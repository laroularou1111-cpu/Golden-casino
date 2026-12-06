-- Golden Casino: accounts, zero starting points, and admin-only point control
-- Run once in Supabase Dashboard > SQL Editor.
-- Login uses a generated internal alias; players only see username/password.
-- Every signup receives the player role. Promote the project owner's account manually in the SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  username text not null default 'Player',
  role text not null default 'player' check (role in ('player', 'admin')),
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists email text;

alter table public.profiles
  alter column points set default 0;

create unique index if not exists profiles_username_unique
  on public.profiles (lower(username));

alter table public.profiles enable row level security;

-- Immutable audit trail for every points movement.
create table if not exists public.casino_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  transaction_type text not null check (transaction_type in ('game_round', 'admin_adjustment')),
  game text,
  bet integer not null default 0 check (bet >= 0),
  payout integer not null default 0 check (payout >= 0),
  balance_before integer not null check (balance_before >= 0),
  balance_after integer not null check (balance_after >= 0),
  created_at timestamptz not null default now()
);

create index if not exists casino_transactions_user_created_idx
  on public.casino_transactions (user_id, created_at desc);

alter table public.casino_transactions enable row level security;
revoke all on table public.casino_transactions from anon, authenticated;
grant select on table public.casino_transactions to authenticated;


revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;

create or replace function public.is_casino_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_casino_admin() from public, anon;
grant execute on function public.is_casino_admin() to authenticated;

drop policy if exists "Players read own transactions or admins read all"
  on public.casino_transactions;
create policy "Players read own transactions or admins read all"
on public.casino_transactions
for select
to authenticated
using (
  user_id = (select auth.uid())
  or (select public.is_casino_admin())
);

drop policy if exists "Players can read own profile or admins can read all"
  on public.profiles;

create policy "Players can read own profile or admins can read all"
on public.profiles
for select
to authenticated
using (
  id = (select auth.uid())
  or (select public.is_casino_admin())
);


-- Admin promotion is intentionally restricted to the project owner in the Supabase SQL Editor.
-- Remove the legacy signup trigger from virtual-casino.sql before installing the current profile trigger.
-- Leaving both triggers active attempts to insert the same profile twice and makes Auth return
-- the generic 'Database error creating new user' message.
drop trigger if exists on_auth_user_created_virtual_player on auth.users;
drop function if exists public.handle_new_virtual_player();

drop function if exists public.claim_first_casino_admin();

create or replace function public.create_casino_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, username, role, points)
  values (
    new.id,
    lower(new.email),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), 'Player'),
    'player',
    0
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

revoke all on function public.create_casino_profile() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_casino on auth.users;
create trigger on_auth_user_created_casino
after insert on auth.users
for each row execute procedure public.create_casino_profile();

-- Backfill email for any profiles created before this version.
update public.profiles p
set email = lower(u.email)
from auth.users u
where u.id = p.id
  and p.email is distinct from lower(u.email);

-- Only an authenticated admin can set another player's point balance.
create or replace function public.admin_set_casino_points(
  p_user_id uuid,
  p_points integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated_points integer;
  previous_points integer;
begin
  if (select auth.uid()) is null
     or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null or p_points is null
     or p_points < 0 or p_points > 1000000000 then
    raise exception 'Invalid player or points amount';
  end if;

  select points into previous_points
  from public.profiles
  where id = p_user_id
  for update;

  if previous_points is null then
    raise exception 'Player profile not found';
  end if;

  update public.profiles
  set points = p_points
  where id = p_user_id
  returning points into updated_points;

  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, (select auth.uid()), 'admin_adjustment',
     0, 0, previous_points, updated_points);

  return updated_points;
end;
$$;

revoke all on function public.admin_set_casino_points(uuid, integer)
  from public, anon;
grant execute on function public.admin_set_casino_points(uuid, integer)
  to authenticated;

-- To promote the owner's account after signup, run this manually in Supabase SQL Editor:
-- update public.profiles set role = 'admin' where lower(username) = lower('YOUR_OWNER_USERNAME');
-- Replace YOUR_OWNER_USERNAME with the exact username you registered. Never expose SQL editor access or service_role keys to players.

-- The app maps usernames to generated internal .invalid email aliases.
-- Players never enter or see an email address.
-- Never give players the service_role key. Keep it private.

-- Virtual-points game rounds (included here so one SQL script installs the full backend).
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
  v_grid text[][] := array_fill('cherry'::text, ARRAY[3,5]);
  v_symbol_roll integer;
  v_symbol text;
  v_symbol_multiplier numeric(8,2);
  v_total_multiplier numeric(12,2) := 0;
  v_matches integer := 0;
  v_line_matches integer;
  v_line_rows integer[] := array[1,1,1,1,1];
  v_winning_lines integer[] := array[]::integer[];
  v_new_points bigint;
  v_player_total integer;
  v_dealer_total integer;
  v_player_card integer;
  v_dealer_card integer;
  v_player_aces integer;
  v_dealer_aces integer;
  v_player_natural boolean;
  v_dealer_natural boolean;
  v_player_counts integer[] := array_fill(0, ARRAY[15]);
  v_dealer_counts integer[] := array_fill(0, ARRAY[15]);
  v_player_suit integer;
  v_dealer_suit integer;
  v_player_first_suit integer;
  v_dealer_first_suit integer;
  v_player_flush boolean;
  v_dealer_flush boolean;
  v_player_straight integer;
  v_dealer_straight integer;
  v_player_pairs integer;
  v_dealer_pairs integer;
  v_player_trips integer;
  v_dealer_trips integer;
  v_player_quads integer;
  v_dealer_quads integer;
  v_player_rank integer;
  v_dealer_rank integer;
  v_player_score integer;
  v_dealer_score integer;
  v_player_hand text;
  v_dealer_hand text;
  v_player_deck integer[];
  v_dealer_deck integer[];
  v_player_third integer;
  v_player_has_third boolean;
  v_banker_draws boolean;
begin
  if v_uid is null then raise exception 'Authentication required'; end if;
  if p_bet is null or p_bet < 1 or p_bet > 1000000 then
    raise exception 'Bet must be between 1 and 1000000 points';
  end if;
  if p_game is null or p_game not in ('slots','roulette','dice','coinflip','wheel','keno','blackjack','poker','baccarat') then
    raise exception 'Unsupported game';
  end if;
  if p_game = 'baccarat' and (p_choice is null or p_choice not in ('player','banker','tie')) then
    raise exception 'Choose player, banker, or tie';
  end if;
  if p_game = 'poker' and (p_choice is null or p_choice not in ('player','dealer','tie')) then
    raise exception 'Choose player, dealer, or tie';
  end if;

  select points into v_points
  from public.profiles
  where id = v_uid
  for update;

  if v_points is null then raise exception 'Player profile not found'; end if;
  if v_points < p_bet then raise exception 'Insufficient points'; end if;

  if p_game = 'slots' then
    -- Server-authoritative 5x3 slot grid. Ten fixed paylines; client only renders results.
    for i in 1..3 loop
      for j in 1..5 loop
        v_symbol_roll := 1 + floor(random()*100)::integer;
        v_grid[i][j] := case
          when v_symbol_roll <= 25 then 'cherry'
          when v_symbol_roll <= 47 then 'lemon'
          when v_symbol_roll <= 65 then 'bell'
          when v_symbol_roll <= 79 then 'grape'
          when v_symbol_roll <= 87 then 'seven'
          when v_symbol_roll <= 93 then 'diamond'
          when v_symbol_roll <= 97 then 'crown'
          else 'dragon'
        end;
      end loop;
    end loop;

    for line_no in 1..10 loop
      v_line_rows := case line_no
        when 1 then array[1,1,1,1,1]
        when 2 then array[2,2,2,2,2]
        when 3 then array[3,3,3,3,3]
        when 4 then array[1,2,3,2,1]
        when 5 then array[3,2,1,2,3]
        when 6 then array[1,1,2,3,3]
        when 7 then array[3,3,2,1,1]
        when 8 then array[2,1,1,1,2]
        when 9 then array[2,3,3,3,2]
        else array[1,2,2,2,1]
      end;
      v_symbol := v_grid[v_line_rows[1]][1];
      v_line_matches := 1;
      for j in 2..5 loop
        if v_grid[v_line_rows[j]][j] = v_symbol then
          v_line_matches := v_line_matches + 1;
        else
          exit;
        end if;
      end loop;
      v_matches := greatest(v_matches, v_line_matches);
      if v_line_matches >= 3 then
        v_symbol_multiplier := case v_symbol
          when 'cherry' then 2 when 'lemon' then 3 when 'bell' then 4
          when 'grape' then 5 when 'seven' then 8 when 'diamond' then 12
          when 'crown' then 20 when 'dragon' then 30 else 0 end;
        if v_line_matches = 4 then
          v_symbol_multiplier := case v_symbol
            when 'cherry' then 5 when 'lemon' then 8 when 'bell' then 12
            when 'grape' then 20 when 'seven' then 40 when 'diamond' then 80
            when 'crown' then 150 when 'dragon' then 250 else 0 end;
        elsif v_line_matches = 5 then
          v_symbol_multiplier := case v_symbol
            when 'cherry' then 10 when 'lemon' then 20 when 'bell' then 40
            when 'grape' then 75 when 'seven' then 150 when 'diamond' then 300
            when 'crown' then 500 when 'dragon' then 1000 else 0 end;
        end if;
        v_total_multiplier := v_total_multiplier + v_symbol_multiplier;
        v_winning_lines := array_append(v_winning_lines, line_no);
      end if;
    end loop;
    v_multiplier := least(v_total_multiplier, 1000);
    if cardinality(v_winning_lines) > 0 then
      v_outcome := 'فوز في ' || cardinality(v_winning_lines)::text || ' خط ربح!';
    else
      v_outcome := 'لم تربح هذه الجولة';
    end if;
  elsif p_game = 'roulette' then
    if p_choice is null or p_choice not in ('red','black','green','even','odd') then raise exception 'Choose red, black, green, even, or odd'; end if;
    v_roll := floor(random()*37)::integer;
    if v_roll = 0 then
      v_outcome := '0 · أخضر';
      if p_choice = 'green' then v_multiplier := 36; end if;
    else
      v_outcome := v_roll::text || case when v_roll in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36) then ' · أحمر' else ' · أسود' end;
      if (p_choice = 'red' and v_roll in (1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36))
        or (p_choice = 'black' and v_roll in (2,4,6,8,10,11,13,15,17,20,22,24,26,28,29,31,33,35))
        or (p_choice = 'even' and v_roll % 2 = 0)
        or (p_choice = 'odd' and v_roll % 2 = 1) then
        v_multiplier := 2;
      end if;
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
    if p_choice is null or p_choice !~ '^(10|[1-9])$' then raise exception 'Choose a number from 1 to 10'; end if;
    v_roll := 1 + floor(random()*10)::integer;
    v_outcome := 'رقم السحب: ' || v_roll::text;
    if v_roll = p_choice::integer then v_multiplier := 8; end if;
  elsif p_game = 'blackjack' then
    -- One-hand blackjack demo: server deals two cards and draws for dealer to 17.
    v_player_total := 0;
    v_dealer_total := 0;
    v_player_aces := 0;
    v_dealer_aces := 0;
    for i in 1..2 loop
      v_player_card := 1 + floor(random()*13)::integer;
      v_dealer_card := 1 + floor(random()*13)::integer;
      v_player_total := v_player_total + case when v_player_card = 1 then 11 else least(v_player_card,10) end;
      v_dealer_total := v_dealer_total + case when v_dealer_card = 1 then 11 else least(v_dealer_card,10) end;
      if v_player_card = 1 then v_player_aces := v_player_aces + 1; end if;
      if v_dealer_card = 1 then v_dealer_aces := v_dealer_aces + 1; end if;
    end loop;
    while v_player_total > 21 and v_player_aces > 0 loop
      v_player_total := v_player_total - 10;
      v_player_aces := v_player_aces - 1;
    end loop;
    while v_dealer_total > 21 and v_dealer_aces > 0 loop
      v_dealer_total := v_dealer_total - 10;
      v_dealer_aces := v_dealer_aces - 1;
    end loop;
    v_player_natural := v_player_total = 21;
    v_dealer_natural := v_dealer_total = 21;
    while v_dealer_total < 17 loop
      v_dealer_card := 1 + floor(random()*13)::integer;
      v_dealer_total := v_dealer_total + case when v_dealer_card = 1 then 11 else least(v_dealer_card,10) end;
      if v_dealer_card = 1 then v_dealer_aces := v_dealer_aces + 1; end if;
      while v_dealer_total > 21 and v_dealer_aces > 0 loop
        v_dealer_total := v_dealer_total - 10;
        v_dealer_aces := v_dealer_aces - 1;
      end loop;
    end loop;
    if v_player_natural and not v_dealer_natural then
      v_multiplier := 2.5;
      v_outcome := 'Blackjack طبيعي! 21 مقابل ' || v_dealer_total || ' · عائد 3:2';
    elsif v_player_natural and v_dealer_natural then
      v_multiplier := 1;
      v_outcome := 'Blackjack طبيعي للطرفين · تعادل';
    elsif v_player_total > 21 then
      v_outcome := 'Blackjack: يدك ' || v_player_total || ' · خسارة';
    elsif v_dealer_total > 21 or v_player_total > v_dealer_total then
      v_multiplier := 2;
      v_outcome := 'Blackjack: يدك ' || v_player_total || ' مقابل الموزّع ' || v_dealer_total || ' · فوز';
    elsif v_player_total = v_dealer_total then
      v_multiplier := 1;
      v_outcome := 'Blackjack: تعادل عند ' || v_player_total;
    else
      v_outcome := 'Blackjack: يدك ' || v_player_total || ' مقابل الموزّع ' || v_dealer_total || ' · خسارة';
    end if;
  elsif p_game = 'poker' then
    -- Server-dealt five-card demo poker. Evaluates pairs, trips, straights,
    -- flushes, full houses and four of a kind (no community-card betting).
    v_player_counts := array_fill(0, ARRAY[15]);
    v_dealer_counts := array_fill(0, ARRAY[15]);
    select array_agg(card_id order by random()) into v_player_deck from generate_series(0,51) as deck(card_id);
    select array_agg(card_id order by random()) into v_dealer_deck from generate_series(0,51) as deck(card_id);
    v_player_first_suit := 0;
    v_dealer_first_suit := 0;
    v_player_flush := true;
    v_dealer_flush := true;
    for i in 1..5 loop
      v_player_card := (v_player_deck[i] % 13) + 2;
      v_dealer_card := (v_dealer_deck[i] % 13) + 2;
      v_player_suit := (v_player_deck[i] / 13) + 1;
      v_dealer_suit := (v_dealer_deck[i] / 13) + 1;
      v_player_counts[v_player_card] := v_player_counts[v_player_card] + 1;
      v_dealer_counts[v_dealer_card] := v_dealer_counts[v_dealer_card] + 1;
      if i = 1 then
        v_player_first_suit := v_player_suit;
        v_dealer_first_suit := v_dealer_suit;
      else
        if v_player_suit <> v_player_first_suit then v_player_flush := false; end if;
        if v_dealer_suit <> v_dealer_first_suit then v_dealer_flush := false; end if;
      end if;
    end loop;
    v_player_pairs := 0; v_dealer_pairs := 0;
    v_player_trips := 0; v_dealer_trips := 0;
    v_player_quads := 0; v_dealer_quads := 0;
    v_player_rank := 0; v_dealer_rank := 0;
    v_player_straight := 0; v_dealer_straight := 0;
    for i in 2..14 loop
      if v_player_counts[i] = 2 then v_player_pairs := v_player_pairs + 1; v_player_rank := greatest(v_player_rank,i); end if;
      if v_dealer_counts[i] = 2 then v_dealer_pairs := v_dealer_pairs + 1; v_dealer_rank := greatest(v_dealer_rank,i); end if;
      if v_player_counts[i] = 3 then v_player_trips := i; end if;
      if v_dealer_counts[i] = 3 then v_dealer_trips := i; end if;
      if v_player_counts[i] = 4 then v_player_quads := i; end if;
      if v_dealer_counts[i] = 4 then v_dealer_quads := i; end if;
    end loop;
    for i in 2..10 loop
      if v_player_counts[i] > 0 and v_player_counts[i+1] > 0 and v_player_counts[i+2] > 0 and v_player_counts[i+3] > 0 and v_player_counts[i+4] > 0 then v_player_straight := i+4; end if;
      if v_dealer_counts[i] > 0 and v_dealer_counts[i+1] > 0 and v_dealer_counts[i+2] > 0 and v_dealer_counts[i+3] > 0 and v_dealer_counts[i+4] > 0 then v_dealer_straight := i+4; end if;
    end loop;
    if v_player_counts[14] > 0 and v_player_counts[2] > 0 and v_player_counts[3] > 0 and v_player_counts[4] > 0 and v_player_counts[5] > 0 then v_player_straight := greatest(v_player_straight,5); end if;
    if v_dealer_counts[14] > 0 and v_dealer_counts[2] > 0 and v_dealer_counts[3] > 0 and v_dealer_counts[4] > 0 and v_dealer_counts[5] > 0 then v_dealer_straight := greatest(v_dealer_straight,5); end if;
    if v_player_flush and v_player_straight > 0 then v_player_score := 800 + v_player_straight; v_player_hand := 'Straight Flush';
    elsif v_player_quads > 0 then v_player_score := 700 + v_player_quads; v_player_hand := 'Four of a Kind';
    elsif v_player_trips > 0 and v_player_pairs > 0 then v_player_score := 600 + v_player_trips; v_player_hand := 'Full House';
    elsif v_player_flush then v_player_score := 500 + (select max(i) from generate_series(2,14) i where v_player_counts[i] > 0); v_player_hand := 'Flush';
    elsif v_player_straight > 0 then v_player_score := 400 + v_player_straight; v_player_hand := 'Straight';
    elsif v_player_trips > 0 then v_player_score := 300 + v_player_trips; v_player_hand := 'Three of a Kind';
    elsif v_player_pairs = 2 then v_player_score := 200 + v_player_rank; v_player_hand := 'Two Pair';
    elsif v_player_pairs = 1 then v_player_score := 100 + v_player_rank; v_player_hand := 'One Pair';
    else v_player_score := 0 + (select max(i) from generate_series(2,14) i where v_player_counts[i] > 0); v_player_hand := 'High Card'; end if;
    if v_dealer_flush and v_dealer_straight > 0 then v_dealer_score := 800 + v_dealer_straight; v_dealer_hand := 'Straight Flush';
    elsif v_dealer_quads > 0 then v_dealer_score := 700 + v_dealer_quads; v_dealer_hand := 'Four of a Kind';
    elsif v_dealer_trips > 0 and v_dealer_pairs > 0 then v_dealer_score := 600 + v_dealer_trips; v_dealer_hand := 'Full House';
    elsif v_dealer_flush then v_dealer_score := 500 + (select max(i) from generate_series(2,14) i where v_dealer_counts[i] > 0); v_dealer_hand := 'Flush';
    elsif v_dealer_straight > 0 then v_dealer_score := 400 + v_dealer_straight; v_dealer_hand := 'Straight';
    elsif v_dealer_trips > 0 then v_dealer_score := 300 + v_dealer_trips; v_dealer_hand := 'Three of a Kind';
    elsif v_dealer_pairs = 2 then v_dealer_score := 200 + v_dealer_rank; v_dealer_hand := 'Two Pair';
    elsif v_dealer_pairs = 1 then v_dealer_score := 100 + v_dealer_rank; v_dealer_hand := 'One Pair';
    else v_dealer_score := 0 + (select max(i) from generate_series(2,14) i where v_dealer_counts[i] > 0); v_dealer_hand := 'High Card'; end if;
    if v_player_score > v_dealer_score then
      v_outcome := 'Poker: يد اللاعب ' || v_player_hand || ' · يد الموزّع ' || v_dealer_hand || ' · فوز اللاعب';
      if p_choice = 'player' then v_multiplier := 2; end if;
    elsif v_player_score = v_dealer_score then
      v_outcome := 'Poker: تعادل · ' || v_player_hand;
      if p_choice = 'tie' then v_multiplier := 9;
      elsif p_choice in ('player','dealer') then v_multiplier := 1;
      end if;
    else
      v_outcome := 'Poker: يد اللاعب ' || v_player_hand || ' · يد الموزّع ' || v_dealer_hand || ' · فوز الموزّع';
      if p_choice = 'dealer' then v_multiplier := 2; end if;
    end if;
  elsif p_game = 'baccarat' then
    v_player_total := 0;
    v_dealer_total := 0;
    v_player_has_third := false;
    v_player_third := 0;
    for i in 1..2 loop
      v_player_card := 1 + floor(random()*13)::integer;
      v_dealer_card := 1 + floor(random()*13)::integer;
      v_player_total := v_player_total + case when v_player_card >= 10 then 0 else v_player_card end;
      v_dealer_total := v_dealer_total + case when v_dealer_card >= 10 then 0 else v_dealer_card end;
    end loop;
    v_player_total := v_player_total % 10;
    v_dealer_total := v_dealer_total % 10;
    -- Natural 8 or 9: neither side draws a third card.
    if v_player_total < 8 and v_dealer_total < 8 then
      if v_player_total <= 5 then
        v_player_card := 1 + floor(random()*13)::integer;
        v_player_third := case when v_player_card >= 10 then 0 else v_player_card end;
        v_player_total := (v_player_total + v_player_third) % 10;
        v_player_has_third := true;
      end if;
      v_banker_draws := false;
      if not v_player_has_third then
        v_banker_draws := v_dealer_total <= 5;
      elsif v_dealer_total <= 2 then
        v_banker_draws := true;
      elsif v_dealer_total = 3 then
        v_banker_draws := v_player_third <> 8;
      elsif v_dealer_total = 4 then
        v_banker_draws := v_player_third between 2 and 7;
      elsif v_dealer_total = 5 then
        v_banker_draws := v_player_third between 4 and 7;
      elsif v_dealer_total = 6 then
        v_banker_draws := v_player_third between 6 and 7;
      end if;
      if v_banker_draws then
        v_dealer_card := 1 + floor(random()*13)::integer;
        v_dealer_total := (v_dealer_total + case when v_dealer_card >= 10 then 0 else v_dealer_card end) % 10;
      end if;
    end if;
    if v_player_total > v_dealer_total then
      v_outcome := 'Baccarat: اللاعب ' || v_player_total || ' · الموزّع ' || v_dealer_total || ' · فوز اللاعب';
      if p_choice = 'player' then v_multiplier := 2; end if;
    elsif v_player_total = v_dealer_total then
      v_outcome := 'Baccarat: تعادل ' || v_player_total;
      if p_choice = 'tie' then v_multiplier := 9;
      elsif p_choice in ('player','banker') then v_multiplier := 1;
      end if;
    else
      v_outcome := 'Baccarat: اللاعب ' || v_player_total || ' · الموزّع ' || v_dealer_total || ' · فوز الموزّع';
      if p_choice = 'banker' then v_multiplier := 1.95; end if;
    end if;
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
  end if;

  v_payout := floor(p_bet * v_multiplier)::integer;
  v_new_points := v_points::bigint - p_bet + v_payout;
  if v_new_points > 1000000000 then raise exception 'Balance limit reached'; end if;

  update public.profiles set points = v_new_points::integer where id = v_uid;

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
    'outcome', v_outcome,
    'grid', to_jsonb(v_grid),
    'winning_lines', to_jsonb(v_winning_lines),
    'matches', v_matches
  );
end;
$$;

revoke all on function public.play_casino_round(text, integer, text) from public, anon;
grant execute on function public.play_casino_round(text, integer, text) to authenticated;


-- Atomic admin point top-ups for existing and new installations.
create or replace function public.admin_add_casino_points(
  p_user_id uuid,
  p_amount integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  previous_points integer;
  updated_points integer;
begin
  if (select auth.uid()) is null
     or not (select public.is_casino_admin()) then
    raise exception 'Administrator access required';
  end if;

  if p_user_id is null or p_amount is null
     or p_amount < 1 or p_amount > 1000000000 then
    raise exception 'Top-up must be between 1 and 1000000000 points';
  end if;

  select points into previous_points
  from public.profiles
  where id = p_user_id
  for update;

  if previous_points is null then
    raise exception 'Player profile not found';
  end if;

  if previous_points::bigint + p_amount::bigint > 1000000000 then
    raise exception 'Balance limit reached';
  end if;

  updated_points := previous_points + p_amount;

  update public.profiles
  set points = updated_points
  where id = p_user_id;

  insert into public.casino_transactions
    (user_id, actor_id, transaction_type, bet, payout, balance_before, balance_after)
  values
    (p_user_id, (select auth.uid()), 'admin_adjustment',
     0, p_amount, previous_points, updated_points);

  return updated_points;
end;
$$;

revoke all on function public.admin_add_casino_points(uuid, integer)
  from public, anon;
grant execute on function public.admin_add_casino_points(uuid, integer)
  to authenticated;
