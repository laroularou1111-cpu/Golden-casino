-- Slot bonus purchase price: 100x the selected stake.
-- Example: 0.200 DT stake => 20.000 DT for 10 bonus spins.
do $migration$
declare
  v_definition text;
begin
  v_definition := pg_get_functiondef('public.slot_bonus_action(text,numeric)'::regprocedure);
  if position('v_cost:=p_bet*10;' in v_definition) = 0 then
    raise exception 'Expected bonus cost expression was not found; no change applied';
  end if;
  v_definition := replace(v_definition, 'v_cost:=p_bet*10;', 'v_cost:=p_bet*100;');
  execute v_definition;
end
$migration$;
