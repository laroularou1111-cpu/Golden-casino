-- Purchased bonus reveal: 3 scatter symbols grant 10 free spins; 4 grant 12.
-- Purchase price remains 100x the selected stake. The client must wait for player confirmation.
do $migration$
declare
  v_definition text;
begin
  v_definition := pg_get_functiondef('public.slot_bonus_action(text,numeric)'::regprocedure);

  if position('v_total numeric(18,3); v_outcome text;' in v_definition) = 0
     or position('v_cost:=p_bet*100;' in v_definition) = 0
     or position('free_spins=10,spin_bet=p_bet,bonus_total=0,bonus_initial=10' in v_definition) = 0 then
    raise exception 'Expected pre-upgrade slot_bonus_action definition was not found';
  end if;

  v_definition := replace(
    v_definition,
    'v_total numeric(18,3); v_outcome text;',
    'v_total numeric(18,3); v_outcome text; v_scatter_count integer:=3; v_initial integer:=0; v_awarded_spins integer:=10;'
  );
  v_definition := replace(
    v_definition,
    'select free_spins,spin_bet,bonus_total into v_spins,v_bet,v_total',
    'select free_spins,spin_bet,bonus_total,bonus_initial into v_spins,v_bet,v_total,v_initial'
  );
  v_definition := replace(
    v_definition,
    '  v_cost:=p_bet*100;',
    '  v_scatter_count:=case when random()<0.5 then 3 else 4 end;' || chr(10) ||
    '  v_awarded_spins:=case when v_scatter_count=3 then 10 else 12 end;' || chr(10) ||
    '  v_cost:=p_bet*100;'
  );
  v_definition := replace(
    v_definition,
    'free_spins=10,spin_bet=p_bet,bonus_total=0,bonus_initial=10',
    'free_spins=v_awarded_spins,spin_bet=p_bet,bonus_total=0,bonus_initial=v_awarded_spins'
  );
  v_definition := replace(
    v_definition,
    '''package'',''10 free spins'',''bet'',p_bet,''cost'',v_cost',
    '''package'',v_awarded_spins::text||'' free spins'',''scatter_count'',v_scatter_count,''bet'',p_bet,''cost'',v_cost'
  );
  v_definition := replace(
    v_definition,
    '''free_spins'',10,''spin_bet'',p_bet,''cost'',v_cost,''balance'',v_balance,''bonus_total'',0',
    '''free_spins'',v_awarded_spins,''scatter_count'',v_scatter_count,''spin_bet'',p_bet,''cost'',v_cost,''balance'',v_balance,''bonus_total'',0,''bonus_initial'',v_awarded_spins'
  );
  v_definition := replace(
    v_definition,
    'select free_spins,bonus_total into v_spins,v_total',
    'select free_spins,bonus_total,bonus_initial into v_spins,v_total,v_initial'
  );
  v_definition := replace(v_definition, '''bonus_initial'',10', '''bonus_initial'',v_initial');

  if position('''scatter_count'',v_scatter_count' in v_definition) = 0
     or position('''bonus_initial'',v_initial' in v_definition) = 0
     or position('v_awarded_spins' in v_definition) = 0 then
    raise exception 'Slot bonus function upgrade was incomplete';
  end if;

  execute v_definition;
end
$migration$;
