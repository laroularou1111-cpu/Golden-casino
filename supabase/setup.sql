-- Golden Casino: accounts, zero starting points, and admin-only point control
-- Run once in Supabase Dashboard > SQL Editor.
-- Login uses a generated internal alias; players only see username/password.
-- After creating the first account, promote it by username using the statement at the bottom.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  username text not null default 'Player',
  role text not null default 'player' check (role in ('player', 'admin')),
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists email text;

alter table public.profiles
  alter column points set default 0;

create unique index if not exists profiles_username_unique
  on public.profiles (lower(username));

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create or replace function public.is_casino_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_casino_admin() from public, anon;
grant execute on function public.is_casino_admin() to authenticated;

drop policy if exists "Players can read own profile or admins can read all"
  on public.profiles;

create policy "Players can read own profile or admins can read all"
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
  or (select public.is_casino_admin())
);


-- Publicly readable only as a yes/no flag: hide first-admin setup after promotion.
create or replace function public.is_casino_admin_configured()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where role = 'admin');
$$;

revoke all on function public.is_casino_admin_configured() from public;
grant execute on function public.is_casino_admin_configured() to anon, authenticated;

-- Allow the first authenticated account to claim the administrator role once.
-- A transaction-level advisory lock prevents two users claiming it concurrently.
create or replace function public.claim_first_casino_admin()
returns boolean
language plpgsql
security definer
set search_path = ''
as $
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('golden-casino-first-admin', 0));

  if exists (select 1 from public.profiles where role = 'admin') then
    return false;
  end if;

  update public.profiles
  set role = 'admin'
  where id = (select auth.uid());

  return found;
end;
$;

revoke all on function public.claim_first_casino_admin() from public, anon;
grant execute on function public.claim_first_casino_admin() to authenticated;

create or replace function public.create_casino_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, username, role, points)
  values (
    new.id,
    lower(new.email),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), 'Player'),
    'player',
    0
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

revoke all on function public.create_casino_profile() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_casino on auth.users;
create trigger on_auth_user_created_casino
after insert on auth.users
for each row execute procedure public.create_casino_profile();

-- Backfill email for any profiles created before this version.
update public.profiles p
set email = lower(u.email)
from auth.users u
where u.id = p.id
  and p.email is distinct from lower(u.email);

-- Only an authenticated admin can set another player's point balance.
create or replace function public.admin_set_casino_points(
  p_user_id uuid,
  p_points integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated_points integer;
begin
  if (select auth.uid()) is null
     or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null or p_points is null
     or p_points < 0 or p_points > 1000000 then
    raise exception 'Invalid player or points amount';
  end if;

  update public.profiles
  set points = p_points
  where id = p_user_id
  returning points into updated_points;

  if updated_points is null then
    raise exception 'Player profile not found';
  end if;

  return updated_points;
end;
$$;

revoke all on function public.admin_set_casino_points(uuid, integer)
  from public, anon;
grant execute on function public.admin_set_casino_points(uuid, integer)
  to authenticated;

-- ONE TIME ONLY: after creating your first account from the website,
-- replace YOUR_USERNAME with that exact username, then run this statement
-- in the SQL Editor to make your account the administrator.
-- update public.profiles
-- set role = 'admin'
-- where lower(username) = lower('YOUR_USERNAME');

-- The app maps usernames to generated internal .invalid email aliases.
-- Players never enter or see an email address.
-- Never give players the service_role key. Keep it private.
