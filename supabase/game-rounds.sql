-- Golden Casino virtual-points game rounds.
-- Run this file in Supabase SQL Editor after supabase/setup.sql.
create or replace function public.play_casino_round(
  p_game text,
  p_bet integer,
  p_choice text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_points integer;
  v_roll integer;
  v_multiplier numeric(8,2) := 0;
  v_payout integer := 0;
  v_outcome text := '';
  v_new_points bigint;
begin
  if v_uid is null then raise exception 'Authentication required'; end if;
  if p_bet is null or p_bet < 1 or p_bet > 1000000 then
    raise exception 'Bet must be between 1 and 1000000 points';
  end if;
  if p_game not in ('slots','roulette','dice','coinflip','wheel','keno','mines','memory','plinko','crash','scratch') then
    raise exception 'Unsupported game';
  end if;

  select points into v_points
  from public.profiles
  where id = v_uid
  for update;

  if v_points is null then raise exception 'Player profile not found'; end if;
  if v_points < p_bet then raise exception 'Insufficient points'; end if;

  if p_game = 'slots' then
    v_roll := floor(random()*100)::integer;
    if v_roll = 0 then v_multiplier := 10;
    elsif v_roll < 5 then v_multiplier := 4;
    elsif v_roll < 18 then v_multiplier := 2;
    elsif v_roll < 46 then v_multiplier := 1;
    else v_multiplier := 0;
    end if;
    v_outcome := case when v_multiplier >= 4 then 'جائزة كبيرة!' when v_multiplier >= 1 then 'فوز!' else 'لم تربح هذه الجولة' end;
  elsif p_game = 'roulette' then
    if p_choice is null or p_choice not in ('red','black','green') then raise exception 'Choose red, black, or green'; end if;
    v_roll := floor(random()*37)::integer;
    if v_roll = 0 then
      v_outcome := '0 · أخضر';
      if p_choice = 'green' then v_multiplier := 36; end if;
    else
      v_outcome := v_roll::text || case when v_roll in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36) then ' · أحمر' else ' · أسود' end;
      if (p_choice = 'red' and v_roll in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36)) or (p_choice = 'black' and v_roll in (2,4,6,8,10,11,13,15,17,20,22,24,26,28,29,31,33,35)) then v_multiplier := 2; end if;
    end if;
  elsif p_game = 'dice' then
    if p_choice is null or p_choice not in ('high','low') then raise exception 'Choose high or low'; end if;
    v_roll := 1 + floor(random()*6)::integer;
    v_outcome := 'نتيجة النرد: ' || v_roll::text;
    if (p_choice = 'high' and v_roll >= 4) or (p_choice = 'low' and v_roll <= 3) then v_multiplier := 2; end if;
  elsif p_game = 'coinflip' then
    if p_choice is null or p_choice not in ('heads','tails') then raise exception 'Choose heads or tails'; end if;
    v_roll := floor(random()*2)::integer;
    v_outcome := case when v_roll = 0 then 'وجه' else 'ظهر' end;
    if (p_choice = 'heads' and v_roll = 0) or (p_choice = 'tails' and v_roll = 1) then v_multiplier := 2; end if;
  elsif p_game = 'keno' then
    if p_choice is null or p_choice !~ '^(1|2|3|4|5|6|7|8|9|10)
    v_roll := floor(random()*100)::integer;
    if v_roll < 2 then v_multiplier := 10;
    elsif v_roll < 8 then v_multiplier := 5;
    elsif v_roll < 20 then v_multiplier := 3;
    elsif v_roll < 45 then v_multiplier := 2;
    elsif v_roll < 70 then v_multiplier := 1;
    else v_multiplier := 0;
    end if;
    v_outcome := 'العجلة توقفت — ×' || v_multiplier::text;
  else
    v_roll := floor(random()*100)::integer;
    if v_roll < 3 then v_multiplier := 5;
    elsif v_roll < 18 then v_multiplier := 2;
    elsif v_roll < 43 then v_multiplier := 1;
    else v_multiplier := 0;
    end if;
    v_outcome := case when v_multiplier > 1 then 'فوز مضاعف!' when v_multiplier = 1 then 'استرجاع الرهان' else 'لم تربح هذه الجولة' end;
  end if;

  v_payout := floor(p_bet * v_multiplier)::integer;
  v_new_points := v_points::bigint - p_bet + v_payout;
  if v_new_points > 1000000000 then raise exception 'Balance limit reached'; end if;

  update public.profiles set points = v_new_points::integer where id = v_uid;

  -- Keep the standalone migration consistent with setup.sql: every round is auditable.
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, game, bet, payout, balance_before, balance_after)
  values
    (v_uid, v_uid, 'game_round', p_game, p_bet, v_payout,
     v_points, v_new_points::integer);

  return jsonb_build_object(
    'game', p_game,
    'bet', p_bet,
    'multiplier', v_multiplier,
    'payout', v_payout,
    'balance', v_new_points,
    'outcome', v_outcome
  );
end;
$$;

revoke all on function public.play_casino_round(text, integer, text) from public, anon;
grant execute on function public.play_casino_round(text, integer, text) to authenticated;
 then raise exception 'Choose a number from 1 to 10'; end if;
    v_roll := 1 + floor(random()*10)::integer;
    v_outcome := 'رقم السحب: ' || v_roll::text;
    if v_roll = p_choice::integer then v_multiplier := 8; end if;
  elsif p_game = 'wheel' then
    v_roll := floor(random()*100)::integer;
    if v_roll < 2 then v_multiplier := 10;
    elsif v_roll < 8 then v_multiplier := 5;
    elsif v_roll < 20 then v_multiplier := 3;
    elsif v_roll < 45 then v_multiplier := 2;
    elsif v_roll < 70 then v_multiplier := 1;
    else v_multiplier := 0;
    end if;
    v_outcome := 'العجلة توقفت — ×' || v_multiplier::text;
  else
    v_roll := floor(random()*100)::integer;
    if v_roll < 3 then v_multiplier := 5;
    elsif v_roll < 18 then v_multiplier := 2;
    elsif v_roll < 43 then v_multiplier := 1;
    else v_multiplier := 0;
    end if;
    v_outcome := case when v_multiplier > 1 then 'فوز مضاعف!' when v_multiplier = 1 then 'استرجاع الرهان' else 'لم تربح هذه الجولة' end;
  end if;

  v_payout := floor(p_bet * v_multiplier)::integer;
  v_new_points := v_points::bigint - p_bet + v_payout;
  if v_new_points > 1000000000 then raise exception 'Balance limit reached'; end if;

  update public.profiles set points = v_new_points::integer where id = v_uid;

  -- Keep the standalone migration consistent with setup.sql: every round is auditable.
  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, game, bet, payout, balance_before, balance_after)
  values
    (v_uid, v_uid, 'game_round', p_game, p_bet, v_payout,
     v_points, v_new_points::integer);

  return jsonb_build_object(
    'game', p_game,
    'bet', p_bet,
    'multiplier', v_multiplier,
    'payout', v_payout,
    'balance', v_new_points,
    'outcome', v_outcome
  );
end;
$$;

revoke all on function public.play_casino_round(text, integer, text) from public, anon;
grant execute on function public.play_casino_round(text, integer, text) to authenticated;
