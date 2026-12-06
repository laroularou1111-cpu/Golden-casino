-- Exact-balance adjustment for administrators.
-- Required by the "Save balance" control in the admin player list.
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
  previous_points integer;
begin
  if (select auth.uid()) is null
     or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null or p_points is null
     or p_points < 0 or p_points > 1000000000 then
    raise exception 'Invalid player or points amount';
  end if;

  select points into previous_points
  from public.profiles
  where id = p_user_id
  for update;

  if previous_points is null then
    raise exception 'Player profile not found';
  end if;

  update public.profiles
  set points = p_points
  where id = p_user_id
  returning points into updated_points;

  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, (select auth.uid()), 'admin_adjustment',
     0, 0, previous_points, updated_points);

  return updated_points;
end;
$$;

revoke all on function public.admin_set_casino_points(uuid, integer)
  from public, anon;
grant execute on function public.admin_set_casino_points(uuid, integer)
  to authenticated;
