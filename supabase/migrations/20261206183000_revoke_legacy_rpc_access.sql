-- Retire unused legacy RPCs. The current frontend uses
-- admin_grant_virtual_points, admin_set_virtual_balance and
-- play_casino_round instead.
revoke execute on function public.admin_set_casino_points(uuid, integer) from authenticated;
revoke execute on function public.is_casino_admin() from authenticated;
revoke execute on function public.is_casino_admin_configured() from authenticated;
revoke execute on function public.play_virtual_arcade(text, bigint, integer) from authenticated;
revoke execute on function public.play_virtual_roulette(bigint, text) from authenticated;
revoke execute on function public.play_virtual_slots(bigint) from authenticated;
