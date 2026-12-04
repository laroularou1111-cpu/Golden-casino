-- Golden Casino: secure demo accounts and virtual points
-- Run this file in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null default 'Player',
  role text not null default 'player' check (role in ('player', 'admin')),
  points integer not null default 1000 check (points >= 0),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_casino_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_casino_admin() from public;
grant execute on function public.is_casino_admin() to authenticated;

drop policy if exists "Players can read own profile or admins can read all" on public.profiles;
create policy "Players can read own profile or admins can read all"
on public.profiles for select to authenticated
using (id = auth.uid() or public.is_casino_admin());

-- No direct INSERT, UPDATE, or DELETE policies are provided.
-- Profile creation and point changes happen through trusted database functions.

create or replace function public.create_casino_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), 'Player')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_casino on auth.users;
create trigger on_auth_user_created_casino
after insert on auth.users
for each row execute procedure public.create_casino_profile();

create or replace function public.change_casino_points(p_delta integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_points integer;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if p_delta is null or abs(p_delta::bigint) > 100000 then
    raise exception 'Invalid points change';
  end if;

  update public.profiles
  set points = points + p_delta
  where id = auth.uid()
    and points + p_delta >= 0
  returning points into new_points;

  if new_points is null then
    raise exception 'Insufficient points or profile missing';
  end if;

  return new_points;
end;
$$;

revoke all on function public.change_casino_points(integer) from public;
grant execute on function public.change_casino_points(integer) to authenticated;
