-- Golden Royale virtual-points backend
-- Run this file in the linked Supabase project's SQL Editor.
-- This is a server-authoritative wallet foundation; never expose service-role keys in the browser.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null,
  role text not null default 'player' check (role in ('player','admin')),
  points bigint not null default 0 check (points >= 0 and points <= 1000000000),
  created_at timestamptz not null default now()
);

create unique index if not exists profiles_username_lower_uidx
  on public.profiles (lower(username));

create table if not exists public.virtual_point_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  entry_type text not null check (entry_type in ('welcome_bonus','admin_grant','admin_adjust','slots_round','roulette_round')),
  delta bigint not null check (delta >= -1000000000 and delta <= 1000000000),
  balance_after bigint not null check (balance_after >= 0),
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Apply the manager-controlled balance policy to existing installations too.
alter table public.profiles alter column points set default 0;
alter table public.virtual_point_ledger
  drop constraint if exists virtual_point_ledger_entry_type_check;
alter table public.virtual_point_ledger
  add constraint virtual_point_ledger_entry_type_check
  check (entry_type in ('welcome_bonus','admin_grant','admin_adjust','slots_round','roulette_round'));

create index if not exists virtual_point_ledger_user_created_idx
  on public.virtual_point_ledger(user_id, created_at desc);

create or replace function public.handle_new_virtual_player()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  chosen_username text;
begin
  chosen_username := trim(coalesce(new.raw_user_meta_data ->> 'username',''));
  if length(chosen_username) < 2 or length(chosen_username) > 32
     or chosen_username !~ '^[[:alnum:]_.-]+$' then
    raise exception 'Username must be 2-32 letters, digits, dots, underscores or hyphens';
  end if;

  insert into public.profiles(id, username, points)
  values (new.id, chosen_username, 0);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_virtual_player on auth.users;
create trigger on_auth_user_created_virtual_player
  after insert on auth.users
  for each row execute function public.handle_new_virtual_player();

create or replace function public.is_virtual_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;
revoke all on function public.is_virtual_admin() from public, anon;
grant execute on function public.is_virtual_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.virtual_point_ledger enable row level security;

drop policy if exists "Players read own profile; admins read all" on public.profiles;
create policy "Players read own profile; admins read all"
on public.profiles for select to authenticated
using (
  id = (select auth.uid()) or public.is_virtual_admin()
);

drop policy if exists "Players read own ledger; admins read all" on public.virtual_point_ledger;
create policy "Players read own ledger; admins read all"
on public.virtual_point_ledger for select to authenticated
using (
  user_id = (select auth.uid()) or public.is_virtual_admin()
);

-- No client-side INSERT/UPDATE/DELETE policies are created for wallet tables.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
revoke all on public.virtual_point_ledger from anon, authenticated;
grant select on public.virtual_point_ledger to authenticated;

create or replace function public.admin_grant_virtual_points(p_user_id uuid, p_amount bigint, p_note text default '')
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  new_balance bigint;
begin
  if actor is null then raise exception 'Authentication required'; end if;
  if not exists (select 1 from public.profiles where id = actor and role = 'admin') then
    raise exception 'Administrator permission required';
  end if;
  if p_amount is null or p_amount < 1 or p_amount > 1000000 then
    raise exception 'Amount must be between 1 and 1000000';
  end if;

  update public.profiles
  set points = points + p_amount
  where id = p_user_id and points <= 1000000000 - p_amount
  returning points into new_balance;
  if new_balance is null then raise exception 'Player not found or balance limit exceeded'; end if;

  insert into public.virtual_point_ledger(user_id, actor_id, entry_type, delta, balance_after, details)
  values (p_user_id, actor, 'admin_grant', p_amount, new_balance,
          jsonb_build_object('note', left(coalesce(p_note,''),200)));
  return new_balance;
end;
$$;

-- Administrator sets the player's exact balance; new accounts start at zero.
create or replace function public.admin_set_virtual_balance(p_user_id uuid, p_balance bigint, p_note text default '')
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  old_balance bigint;
  new_balance bigint;
begin
  if actor is null then raise exception 'Authentication required'; end if;
  if not exists (select 1 from public.profiles where id = actor and role = 'admin') then
    raise exception 'Administrator permission required';
  end if;
  if p_balance is null or p_balance < 0 or p_balance > 1000000000 then
    raise exception 'Balance must be between 0 and 1000000000';
  end if;

  select points into old_balance
  from public.profiles where id = p_user_id for update;
  if old_balance is null then raise exception 'Player not found'; end if;

  update public.profiles set points = p_balance
  where id = p_user_id returning points into new_balance;

  if new_balance <> old_balance then
    insert into public.virtual_point_ledger(user_id, actor_id, entry_type, delta, balance_after, details)
    values (p_user_id, actor, 'admin_adjust', new_balance - old_balance, new_balance,
      jsonb_build_object('note', left(coalesce(p_note,''),200), 'old_balance', old_balance));
  end if;
  return new_balance;
end;
$$;

revoke all on function public.admin_set_virtual_balance(uuid,bigint,text) from public, anon;
grant execute on function public.admin_set_virtual_balance(uuid,bigint,text) to authenticated;

create or replace function public.play_virtual_slots(p_bet bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  player_id uuid := auth.uid();
  symbols text[] := array['cherry','lemon','bell','star','diamond','seven'];
  bytes bytea;
  a integer; b integer; c integer;
  payout bigint := 0;
  delta bigint;
  new_balance bigint;
  outcome text;
begin
  if player_id is null then raise exception 'Authentication required'; end if;
  if p_bet is null or p_bet < 5 or p_bet > 100 then
    raise exception 'Bet must be between 5 and 100 virtual points';
  end if;

  -- Generate outcome on the server; browser input cannot choose winning symbols.
  bytes := extensions.gen_random_bytes(3);
  a := get_byte(bytes,0) % 6;
  b := get_byte(bytes,1) % 6;
  c := get_byte(bytes,2) % 6;

  update public.profiles
  set points = points - p_bet
  where id = player_id and points >= p_bet
  returning points into new_balance;
  if new_balance is null then raise exception 'Insufficient virtual points'; end if;

  if a = b and b = c then
    payout := p_bet * 5;
    outcome := 'triple';
  elsif a = b or a = c or b = c then
    payout := p_bet;
    outcome := 'pair';
  else
    outcome := 'loss';
  end if;

  if payout > 0 then
    update public.profiles set points = points + payout
    where id = player_id returning points into new_balance;
  end if;

  delta := payout - p_bet;
  insert into public.virtual_point_ledger(user_id, actor_id, entry_type, delta, balance_after, details)
  values (player_id, player_id, 'slots_round', delta, new_balance,
          jsonb_build_object('bet',p_bet,'payout',payout,'symbols',
            jsonb_build_array(symbols[a+1],symbols[b+1],symbols[c+1]),'outcome',outcome));

  return jsonb_build_object(
    'symbols', jsonb_build_array(symbols[a+1],symbols[b+1],symbols[c+1]),
    'bet', p_bet, 'payout', payout, 'net', delta,
    'balance', new_balance, 'outcome', outcome
  );
end;
$$;

create or replace function public.play_virtual_roulette(p_bet bigint, p_choice text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  player_id uuid := auth.uid();
  bytes bytea;
  n integer;
  landed_color text;
  payout bigint := 0;
  new_balance bigint;
  delta bigint;
begin
  if player_id is null then raise exception 'Authentication required'; end if;
  if p_bet is null or p_bet < 5 or p_bet > 100 then
    raise exception 'Bet must be between 5 and 100 virtual points';
  end if;
  if p_choice not in ('red','black','green') then
    raise exception 'Invalid roulette choice';
  end if;

  bytes := extensions.gen_random_bytes(4);
  n := mod(
    get_byte(bytes,0)::bigint * 16777216 +
    get_byte(bytes,1)::bigint * 65536 +
    get_byte(bytes,2)::bigint * 256 +
    get_byte(bytes,3)::bigint,
    37
  )::integer;
  if n = 0 then
    landed_color := 'green';
  elsif n in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36) then
    landed_color := 'red';
  else
    landed_color := 'black';
  end if;

  update public.profiles
  set points = points - p_bet
  where id = player_id and points >= p_bet
  returning points into new_balance;
  if new_balance is null then raise exception 'Insufficient virtual points'; end if;

  if p_choice = landed_color then
    payout := p_bet * case when landed_color = 'green' then 14 else 2 end;
  end if;
  if payout > 0 then
    update public.profiles set points = points + payout
    where id = player_id returning points into new_balance;
  end if;

  delta := payout - p_bet;
  insert into public.virtual_point_ledger(user_id, actor_id, entry_type, delta, balance_after, details)
  values (player_id, player_id, 'roulette_round', delta, new_balance,
          jsonb_build_object('bet',p_bet,'payout',payout,'number',n,'color',landed_color,'choice',p_choice));

  return jsonb_build_object('number',n,'color',landed_color,'choice',p_choice,
    'bet',p_bet,'payout',payout,'net',delta,'balance',new_balance);
end;
$$;

revoke all on function public.admin_grant_virtual_points(uuid,bigint,text) from public, anon;
grant execute on function public.admin_grant_virtual_points(uuid,bigint,text) to authenticated;
revoke all on function public.play_virtual_slots(bigint) from public, anon;
grant execute on function public.play_virtual_slots(bigint) to authenticated;
revoke all on function public.play_virtual_roulette(bigint,text) from public, anon;
grant execute on function public.play_virtual_roulette(bigint,text) to authenticated;

-- Promote the owner's account manually after signing up (run once as project owner):
-- update public.profiles set role='admin' where lower(username)=lower('YOUR_USERNAME');
-- All new players start with 0 points. The admin sets their exact balance via admin_set_virtual_balance.
