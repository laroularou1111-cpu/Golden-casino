DO $migration$
DECLARE
  v_definition text;
  v_old text := $old$if p_game not in ($old$;
  v_new text := $new$if p_game is null or p_game not in ($new$;
BEGIN
  SELECT pg_get_functiondef('public.play_casino_round(text,integer,text)'::regprocedure)
    INTO v_definition;
  IF position(v_old in v_definition) = 0 THEN
    RAISE EXCEPTION 'Expected game validation was not found; migration stopped safely';
  END IF;
  v_definition := replace(v_definition, v_old, v_new);
  EXECUTE v_definition;
END
$migration$;
