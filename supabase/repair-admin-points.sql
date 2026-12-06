-- Golden Casino: repair admin point management
-- Safe to run more than once. Does not delete profiles or player balances.

create table if not exists public.casino_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  transaction_type text not null check (transaction_type in ('game_round', 'admin_adjustment')),
  game text,
  bet integer not null default 0 check (bet >= 0),
  payout integer not null default 0 check (payout >= 0),
  balance_before integer not null check (balance_before >= 0),
  balance_after integer not null check (balance_after >= 0),
  created_at timestamptz not null default now()
);

create index if not exists casino_transactions_user_created_idx
  on public.casino_transactions (user_id, created_at desc);

alter table public.casino_transactions enable row level security;
revoke all on table public.casino_transactions from anon, authenticated;
grant select on table public.casino_transactions to authenticated;

create or replace function public.is_casino_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_casino_admin() from public, anon;
grant execute on function public.is_casino_admin() to authenticated;

drop policy if exists "Players read own transactions or admins read all"
  on public.casino_transactions;
create policy "Players read own transactions or admins read all"
on public.casino_transactions
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_casino_admin()));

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
  previous_points integer;
  updated_points integer;
begin
  if (select auth.uid()) is null or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;
  if p_user_id is null or p_points is null or p_points < 0 or p_points > 1000000000 then
    raise exception 'Invalid player or points amount';
  end if;
  select points into previous_points
  from public.profiles where id = p_user_id for update;
  if previous_points is null then raise exception 'Player profile not found'; end if;
  update public.profiles set points = p_points
  where id = p_user_id returning points into updated_points;
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values (p_user_id, (select auth.uid()), 'admin_adjustment', 0, 0, previous_points, updated_points);
  return updated_points;
end;
$$;

revoke all on function public.admin_set_casino_points(uuid, integer) from public, anon;
grant execute on function public.admin_set_casino_points(uuid, integer) to authenticated;

create or replace function public.admin_add_casino_points(
  p_user_id uuid,
  p_amount integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  previous_points integer;
  updated_points integer;
begin
  if (select auth.uid()) is null or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;
  if p_user_id is null or p_amount is null or p_amount < 1 or p_amount > 1000000000 then
    raise exception 'Top-up must be between 1 and 1000000000 points';
  end if;
  select points into previous_points
  from public.profiles where id = p_user_id for update;
  if previous_points is null then raise exception 'Player profile not found'; end if;
  if previous_points::bigint + p_amount::bigint > 1000000000 then
    raise exception 'Balance limit reached';
  end if;
  updated_points := previous_points + p_amount;
  update public.profiles set points = updated_points where id = p_user_id;
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values (p_user_id, (select auth.uid()), 'admin_adjustment', 0, p_amount, previous_points, updated_points);
  return updated_points;
end;
$$;

revoke all on function public.admin_add_casino_points(uuid, integer) from public, anon;
grant execute on function public.admin_add_casino_points(uuid, integer) to authenticated;
