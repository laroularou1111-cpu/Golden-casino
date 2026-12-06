DO $migration$
DECLARE
  v_definition text;
  v_old_decl text := $old$v_grid jsonb := '[]'::jsonb;$old$;
  v_new_decl text := $new$v_grid jsonb := '[]'::jsonb;
  v_winning_lines jsonb := '[]'::jsonb;$new$;
  v_old_win text := $old$if v_match >= 3 then$old$;
  v_new_win text := $new$if v_match >= 3 then
        v_winning_lines := v_winning_lines || jsonb_build_array(v_line);$new$;
  v_old_return text := $old$'outcome',v_outcome,'grid',v_grid);$old$;
  v_new_return text := $new$'outcome',v_outcome,'grid',v_grid,'winning_lines',v_winning_lines);$new$;
BEGIN
  SELECT pg_get_functiondef('public.play_casino_round(text,integer,text)'::regprocedure)
    INTO v_definition;
  IF position(v_old_decl in v_definition)=0 OR position(v_old_win in v_definition)=0 OR position(v_old_return in v_definition)=0 THEN
    RAISE EXCEPTION 'Expected slot engine sections not found; migration stopped safely';
  END IF;
  v_definition := replace(v_definition,v_old_decl,v_new_decl);
  v_definition := replace(v_definition,v_old_win,v_new_win);
  v_definition := replace(v_definition,v_old_return,v_new_return);
  EXECUTE v_definition;
END
$migration$;
