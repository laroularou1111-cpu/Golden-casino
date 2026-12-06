-- Restore the exact RPC contract used by the current Golden Casino admin UI.
-- All writes remain server-side and require the caller to be an admin.

create or replace function public.admin_set_virtual_balance(
  p_user_id uuid,
  p_balance integer,
  p_note text default null
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := (select auth.uid());
  v_before integer;
begin
  if v_actor is null or not exists (
    select 1 from public.profiles where id = v_actor and role = 'admin'
  ) then
    raise exception 'Administrator access required';
  end if;
  if p_user_id is null or p_balance is null or p_balance < 0 or p_balance > 1000000000 then
    raise exception 'Invalid player or balance';
  end if;

  select points into v_before from public.profiles where id = p_user_id for update;
  if v_before is null then raise exception 'Player profile not found'; end if;

  update public.profiles set points = p_balance where id = p_user_id;
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, v_actor, 'admin_adjustment', 0, greatest(p_balance - v_before, 0), v_before, p_balance);
  return p_balance;
end;
$$;

create or replace function public.admin_grant_virtual_points(
  p_user_id uuid,
  p_amount integer,
  p_note text default null
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := (select auth.uid());
  v_before integer;
  v_after bigint;
begin
  if v_actor is null or not exists (
    select 1 from public.profiles where id = v_actor and role = 'admin'
  ) then
    raise exception 'Administrator access required';
  end if;
  if p_user_id is null or p_amount is null or p_amount < 1 or p_amount > 1000000 then
    raise exception 'Top-up must be between 1 and 1000000 points';
  end if;

  select points into v_before from public.profiles where id = p_user_id for update;
  if v_before is null then raise exception 'Player profile not found'; end if;
  v_after := v_before::bigint + p_amount::bigint;
  if v_after > 1000000000 then raise exception 'Balance limit reached'; end if;

  update public.profiles set points = v_after::integer where id = p_user_id;
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, v_actor, 'admin_adjustment', 0, p_amount, v_before, v_after::integer);
  return v_after::integer;
end;
$$;

revoke all on function public.admin_set_virtual_balance(uuid, integer, text) from public, anon;
revoke all on function public.admin_grant_virtual_points(uuid, integer, text) from public, anon;
grant execute on function public.admin_set_virtual_balance(uuid, integer, text) to authenticated;
grant execute on function public.admin_grant_virtual_points(uuid, integer, text) to authenticated;
