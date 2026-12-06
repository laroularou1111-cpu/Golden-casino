-- Additive admin point top-ups. Existing admin_set_casino_points remains available
-- for setting an exact balance; this function safely adds points atomically.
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
  if (select auth.uid()) is null
     or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null or p_amount is null
     or p_amount < 1 or p_amount > 1000000000 then
    raise exception 'Top-up must be between 1 and 1000000000 points';
  end if;

  select points into previous_points
  from public.profiles
  where id = p_user_id
  for update;

  if previous_points is null then
    raise exception 'Player profile not found';
  end if;

  if previous_points::bigint + p_amount::bigint > 1000000000 then
    raise exception 'Balance limit reached';
  end if;

  updated_points := previous_points + p_amount;

  update public.profiles
  set points = updated_points
  where id = p_user_id;

  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, (select auth.uid()), 'admin_adjustment',
     0, p_amount, previous_points, updated_points);

  return updated_points;
end;
$$;

revoke all on function public.admin_add_casino_points(uuid, integer)
  from public, anon;
grant execute on function public.admin_add_casino_points(uuid, integer)
  to authenticated;
