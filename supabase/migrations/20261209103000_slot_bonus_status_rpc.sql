create or replace function public.slot_bonus_status()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_points numeric(18,3);
  v_spins integer := 0;
  v_bet numeric(18,3) := 0.200;
  v_total numeric(18,3) := 0;
  v_initial integer := 0;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  select p.points,
         coalesce(w.free_spins, 0),
         coalesce(w.spin_bet, 0.200),
         coalesce(w.bonus_total, 0),
         coalesce(w.bonus_initial, 0)
    into v_points, v_spins, v_bet, v_total, v_initial
    from public.profiles p
    left join public.slot_bonus_wallet w on w.user_id = p.id
   where p.id = v_uid;

  if not found then
    raise exception 'Player profile not found';
  end if;

  return jsonb_build_object(
    'action', 'status',
    'balance', v_points,
    'free_spins', v_spins,
    'spin_bet', v_bet,
    'bonus_total', v_total,
    'bonus_initial', v_initial
  );
end;
$$;

revoke all on function public.slot_bonus_status() from public;
revoke all on function public.slot_bonus_status() from anon;
grant execute on function public.slot_bonus_status() to authenticated;
