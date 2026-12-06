-- Golden Royale: repair the Auth -> profiles signup trigger.
-- Run this once in Supabase SQL Editor after the main setup.sql.
-- It removes the old virtual-casino trigger so only one profile is created per signup.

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

drop trigger if exists on_auth_user_created_virtual_player on auth.users;
drop trigger if exists on_auth_user_created_casino on auth.users;

create trigger on_auth_user_created_casino
after insert on auth.users
for each row execute function public.create_casino_profile();
