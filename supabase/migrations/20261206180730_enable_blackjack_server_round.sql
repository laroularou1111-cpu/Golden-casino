DO $migration$
DECLARE
  v_definition text;
  v_old_games text := $old$if p_game not in ('slots','roulette','dice','coinflip','wheel','keno','mines','memory','plinko','crash','scratch','baccarat','poker') then$old$;
  v_new_games text := $new$if p_game not in ('slots','roulette','dice','coinflip','wheel','keno','mines','memory','plinko','crash','scratch','baccarat','poker','blackjack') then$new$;
  v_anchor text := $anchor$elsif p_game = 'poker' then$anchor$;
  v_blackjack text := $code$  elsif p_game = 'blackjack' then
    v_player := (1 + floor(random()*11)::integer) + (1 + floor(random()*11)::integer);
    v_dealer := (1 + floor(random()*11)::integer) + (1 + floor(random()*11)::integer);
    v_outcome := 'مجموع اللاعب ' || v_player::text || ' · مجموع الموزّع ' || v_dealer::text;
    if v_player > 21 then
      v_outcome := v_outcome || ' · تجاوزت 21 وخسرت';
    elsif v_dealer > 21 or v_player > v_dealer then
      v_multiplier := 2;
      v_outcome := v_outcome || ' · فزت في Blackjack!';
    elsif v_player = v_dealer then
      v_multiplier := 1;
      v_outcome := v_outcome || ' · تعادل، استرجاع الرهان';
    else
      v_outcome := v_outcome || ' · فاز الموزّع';
    end if;

$code$;
BEGIN
  SELECT pg_get_functiondef('public.play_casino_round(text,integer,text)'::regprocedure)
    INTO v_definition;
  IF position(v_old_games in v_definition) = 0 THEN
    RAISE EXCEPTION 'Expected game allow-list was not found; migration stopped safely';
  END IF;
  IF position(v_anchor in v_definition) = 0 THEN
    RAISE EXCEPTION 'Expected poker branch was not found; migration stopped safely';
  END IF;
  v_definition := replace(v_definition, v_old_games, v_new_games);
  IF position($marker$elsif p_game = 'blackjack' then$marker$ in v_definition) = 0 THEN
    v_definition := replace(v_definition, v_anchor, v_blackjack || v_anchor);
  END IF;
  EXECUTE v_definition;
END
$migration$;
