-- Golden Royale: server-authoritative arcade wallet upgrade
-- Run in Supabase SQL Editor after virtual-casino.sql.

alter table public.virtual_point_ledger
  drop constraint if exists virtual_point_ledger_entry_type_check;
alter table public.virtual_point_ledger
  add constraint virtual_point_ledger_entry_type_check
  check (entry_type in ('welcome_bonus','admin_grant','admin_adjust','slots_round','roulette_round','arcade_round'));

create or replace function public.play_virtual_arcade(
  p_game text,
  p_bet bigint,
  p_pick integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  player_id uuid := auth.uid();
  roll1 integer;
  roll2 integer;
  roll3 integer;
  pick_value integer;
  payout bigint := 0;
  new_balance bigint;
  display_text text := '';
  result_text text := '';
  game_outcome text := 'loss';
  multiplier numeric := 0;
begin
  if player_id is null then raise exception 'Authentication required'; end if;
  if p_bet is null or p_bet < 5 or p_bet > 100 then
    raise exception 'Bet must be between 5 and 100 virtual points';
  end if;
  if p_game not in ('highcard','luckypick','gemmatch','dice','plinko','crash','mines') then
    raise exception 'Unsupported arcade game';
  end if;

  update public.profiles set points = points - p_bet
  where id = player_id and points >= p_bet
  returning points into new_balance;
  if new_balance is null then raise exception 'Insufficient virtual points'; end if;

  if p_game = 'highcard' then
    roll1 := 1 + floor(random()*13)::integer;
    roll2 := 1 + floor(random()*13)::integer;
    display_text := 'ورقتك '||roll1||' مقابل ورقة الموزع '||roll2;
    if roll1 > roll2 then payout:=p_bet*2; multiplier:=2; game_outcome:='win';
    elsif roll1 = roll2 then payout:=p_bet; multiplier:=1; game_outcome:='push'; end if;
  elsif p_game = 'luckypick' then
    if p_pick is null or p_pick not between 1 and 6 then raise exception 'Pick must be between 1 and 6'; end if;
    roll1 := 1 + floor(random()*6)::integer;
    display_text := 'الرقم الناتج: '||roll1;
    if roll1=p_pick then payout:=p_bet*5; multiplier:=5; game_outcome:='win'; end if;
  elsif p_game = 'gemmatch' then
    roll1 := floor(random()*5)::integer;
    roll2 := floor(random()*5)::integer;
    display_text := 'رمزان: '||roll1||' و '||roll2;
    if roll1=roll2 then payout:=p_bet*3; multiplier:=3; game_outcome:='win'; end if;
  elsif p_game = 'dice' then
    roll1 := 1 + floor(random()*6)::integer;
    roll2 := 1 + floor(random()*6)::integer;
    display_text := 'النرد: '||roll1||' مقابل '||roll2;
    if roll1>roll2 then payout:=p_bet*2; multiplier:=2; game_outcome:='win';
    elsif roll1=roll2 then payout:=p_bet; multiplier:=1; game_outcome:='push'; end if;
  elsif p_game = 'plinko' then
    roll1 := floor(random()*7)::integer;
    multiplier := (array[5,2,1,0,1,2,5])[roll1+1];
    payout := p_bet*multiplier;
    display_text := 'سقطت الكرة في الخانة '||(roll1+1)||' — المضاعف ×'||multiplier;
    game_outcome := case when multiplier>1 then 'win' when multiplier=1 then 'push' else 'loss' end;
  elsif p_game = 'crash' then
    if p_pick is null or p_pick not between 2 and 5 then raise exception 'Target must be between 2 and 5'; end if;
    roll1 := 100 + floor(random()*451)::integer;
    display_text := 'انتهت الجولة عند '||(roll1/100.0)||'x';
    if roll1 >= p_pick*100 then payout:=p_bet*p_pick; multiplier:=p_pick; game_outcome:='win'; end if;
  elsif p_game = 'mines' then
    if p_pick is null or p_pick not between 1 and 5 then raise exception 'Pick must be between 1 and 5'; end if;
    roll1 := 1 + floor(random()*5)::integer;
    display_text := 'الخانة المختارة: '||p_pick;
    if roll1=p_pick then payout:=p_bet*4; multiplier:=4; game_outcome:='win'; end if;
  end if;

  if payout>0 then
    update public.profiles set points=points+payout
    where id=player_id returning points into new_balance;
  end if;
  insert into public.virtual_point_ledger(user_id,actor_id,entry_type,delta,balance_after,details)
  values(player_id,player_id,'arcade_round',payout-p_bet,new_balance,
    jsonb_build_object('game',p_game,'bet',p_bet,'payout',payout,'pick',p_pick,'outcome',game_outcome,'multiplier',multiplier,'display',display_text));
  result_text := case when game_outcome='win' then 'فزت!' when game_outcome='push' then 'تعادل واسترجعت رهانك.' else 'انتهت الجولة دون ربح.' end;
  return jsonb_build_object('game',p_game,'bet',p_bet,'payout',payout,'net',payout-p_bet,'balance',new_balance,'outcome',game_outcome,'multiplier',multiplier,'display',display_text,'message',result_text);
end;
$$;

revoke all on function public.play_virtual_arcade(text,bigint,integer) from public, anon;
grant execute on function public.play_virtual_arcade(text,bigint,integer) to authenticated;
