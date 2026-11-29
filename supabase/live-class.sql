-- Digital Footprint Adventure: live class mode (teacher room, students join, live dashboard).
-- Run once in Supabase: SQL Editor -> New query -> paste this whole file -> Run.
-- Safe to run again: it only creates what is missing and replaces the functions.
--
-- Security model (no student accounts):
--   * Anyone with the app can READ rooms (code, status) and players (nickname, avatar, progress).
--     Nothing personal is stored: only the nickname the child types and their game progress.
--   * Nobody can write to the tables directly. All changes go through the functions below,
--     which check a secret key: the teacher's room key, or the student's own player key.
--   * The secret keys live in separate tables that nobody can read through the API.
--   * Rooms older than 2 days are deleted when a new room is created.

create extension if not exists pgcrypto;

create table if not exists public.rooms (
  code text primary key check (code ~ '^[0-9]{6}$'),
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'ended')),
  created_at timestamptz not null default now(),
  started_at timestamptz,
  ended_at timestamptz
);

create table if not exists public.room_keys (
  code text primary key references public.rooms (code) on delete cascade,
  host_key uuid not null
);

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  room_code text not null references public.rooms (code) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 20),
  avatar_id text not null check (char_length(avatar_id) <= 20),
  world text,
  mission int not null default 0,
  completed text[] not null default '{}',
  stars int not null default 0,
  score int not null default 0,
  joined_at timestamptz not null default now(),
  progress_at timestamptz not null default now(),
  finished_at timestamptz,
  unique (room_code, nickname)
);

create table if not exists public.player_keys (
  player_id uuid primary key references public.players (id) on delete cascade,
  player_key uuid not null
);

create index if not exists players_room_idx on public.players (room_code);
alter table public.players replica identity full;

alter table public.rooms enable row level security;
alter table public.room_keys enable row level security;
alter table public.players enable row level security;
alter table public.player_keys enable row level security;

drop policy if exists "rooms are readable" on public.rooms;
create policy "rooms are readable" on public.rooms for select using (true);
drop policy if exists "players are readable" on public.players;
create policy "players are readable" on public.players for select using (true);
-- room_keys and player_keys have no policies: they cannot be read or written through the API.

revoke all on public.room_keys, public.player_keys from anon, authenticated;
revoke insert, update, delete on public.rooms, public.players from anon, authenticated;
grant select on public.rooms, public.players to anon, authenticated;

-- Teacher: create a room with a new 6-digit code.
create or replace function public.create_room()
returns json language plpgsql security definer set search_path = public as $$
declare
  new_code text;
  new_key uuid := gen_random_uuid();
begin
  delete from rooms where created_at < now() - interval '2 days';
  loop
    new_code := lpad((floor(random() * 900000) + 100000)::int::text, 6, '0');
    exit when not exists (select 1 from rooms where code = new_code);
  end loop;
  insert into rooms (code) values (new_code);
  insert into room_keys (code, host_key) values (new_code, new_key);
  return json_build_object('code', new_code, 'host_key', new_key);
end $$;

-- Teacher: start or end the game.
create or replace function public.set_room_status(p_code text, p_host_key uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from room_keys where code = p_code and host_key = p_host_key) then
    raise exception 'not allowed';
  end if;
  if p_status not in ('waiting', 'playing', 'ended') then
    raise exception 'bad status';
  end if;
  update rooms set
    status = p_status,
    started_at = case when p_status = 'playing' then coalesce(started_at, now()) else started_at end,
    ended_at = case when p_status = 'ended' then now() else null end
  where code = p_code;
end $$;

-- Teacher: remove a player from the room.
create or replace function public.remove_player(p_code text, p_host_key uuid, p_player_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from room_keys where code = p_code and host_key = p_host_key) then
    raise exception 'not allowed';
  end if;
  delete from players where id = p_player_id and room_code = p_code;
end $$;

-- Student: join a room. Returns the player's id and secret key.
-- Joining again with the same name and key (e.g. after a refresh) returns the same player.
create or replace function public.join_room(p_code text, p_nickname text, p_avatar text, p_player_key uuid default null)
returns json language plpgsql security definer set search_path = public as $$
declare
  existing uuid;
  new_id uuid;
  new_key uuid := coalesce(p_player_key, gen_random_uuid());
begin
  if not exists (select 1 from rooms where code = p_code and status <> 'ended') then
    raise exception 'room not found';
  end if;
  select p.id into existing from players p where p.room_code = p_code and lower(p.nickname) = lower(trim(p_nickname));
  if existing is not null then
    if p_player_key is not null and exists (select 1 from player_keys where player_id = existing and player_key = p_player_key) then
      update players set avatar_id = p_avatar where id = existing;
      return json_build_object('id', existing, 'player_key', p_player_key);
    end if;
    raise exception 'name taken';
  end if;
  insert into players (room_code, nickname, avatar_id) values (p_code, trim(p_nickname), p_avatar) returning id into new_id;
  insert into player_keys (player_id, player_key) values (new_id, new_key);
  return json_build_object('id', new_id, 'player_key', new_key);
end $$;

-- Student: report progress. The server works out stars, score and timings.
-- score = 4 points per finished world + missions finished in the current world.
create or replace function public.report_progress(p_player_id uuid, p_player_key uuid, p_world text, p_mission int, p_completed text[])
returns void language plpgsql security definer set search_path = public as $$
declare
  old_score int;
  new_stars int := coalesce(array_length(p_completed, 1), 0);
  new_score int;
begin
  if not exists (select 1 from player_keys where player_id = p_player_id and player_key = p_player_key) then
    raise exception 'not allowed';
  end if;
  new_score := least(16, new_stars * 4 + case when p_world is not null and not (p_world = any (p_completed)) then greatest(0, least(3, p_mission - 1)) else 0 end);
  select score into old_score from players where id = p_player_id;
  update players set
    world = p_world,
    mission = greatest(0, least(4, p_mission)),
    completed = p_completed,
    stars = least(4, new_stars),
    score = greatest(score, new_score),
    progress_at = case when new_score > old_score then now() else progress_at end,
    finished_at = case when new_stars >= 4 and finished_at is null then now() else finished_at end
  where id = p_player_id;
end $$;

grant execute on function public.create_room() to anon, authenticated;
grant execute on function public.set_room_status(text, uuid, text) to anon, authenticated;
grant execute on function public.remove_player(text, uuid, uuid) to anon, authenticated;
grant execute on function public.join_room(text, text, text, uuid) to anon, authenticated;
grant execute on function public.report_progress(uuid, uuid, text, int, text[]) to anon, authenticated;

-- Live updates for the teacher dashboard and the student lobby.
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'rooms') then
    alter publication supabase_realtime add table public.rooms;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'players') then
    alter publication supabase_realtime add table public.players;
  end if;
end $$;
