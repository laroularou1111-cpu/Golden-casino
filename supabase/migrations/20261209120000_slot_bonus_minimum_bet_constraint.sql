-- Allow the configured minimum slot wager (0.200 DT) to be stored for bonus spins.
-- The previous CHECK required spin_bet >= 1, so both bonus purchase and scatter awards
-- failed when a player used the minimum 0.200 DT wager.
update public.slot_bonus_wallet
set spin_bet = 0.200
where spin_bet < 0.200;

alter table public.slot_bonus_wallet
  alter column spin_bet set default 0.200;

alter table public.slot_bonus_wallet
  drop constraint if exists slot_bonus_wallet_spin_bet_check;

alter table public.slot_bonus_wallet
  add constraint slot_bonus_wallet_spin_bet_check
  check (spin_bet >= 0.200 and spin_bet <= 1000000);
