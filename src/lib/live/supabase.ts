import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { AvatarId, WorldId } from "../assets";
import type { HostRoom, JoinError, LiveBackend, LivePlayer, LiveRoom, PlayerTicket, RoomStatus } from "./types";

type RoomRow = { code: string; status: RoomStatus; created_at: string; started_at: string | null; ended_at: string | null };
type PlayerRow = {
  id: string;
  nickname: string;
  avatar_id: string;
  world: string | null;
  mission: number;
  completed: string[];
  stars: number;
  score: number;
  joined_at: string;
  progress_at: string;
  finished_at: string | null;
};

const toRoom = (r: RoomRow): LiveRoom => ({ code: r.code, status: r.status, createdAt: r.created_at, startedAt: r.started_at, endedAt: r.ended_at });
const toPlayer = (p: PlayerRow): LivePlayer => ({
  id: p.id,
  nickname: p.nickname,
  avatarId: p.avatar_id as AvatarId,
  world: p.world as WorldId | null,
  mission: p.mission,
  completed: (p.completed ?? []) as WorldId[],
  stars: p.stars,
  score: p.score,
  joinedAt: p.joined_at,
  progressAt: p.progress_at,
  finishedAt: p.finished_at,
});

/**
 * Live class server on Supabase (tables and functions in supabase/live-class.sql).
 * Uses only the public anon key from environment variables; writes go through
 * database functions that check the teacher's or student's secret key.
 */
export class SupabaseLive implements LiveBackend {
  readonly kind = "supabase" as const;
  private db: SupabaseClient;

  constructor(url: string, anonKey: string) {
    this.db = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  }

  async createRoom(): Promise<HostRoom> {
    const { data, error } = await this.db.rpc("create_room");
    if (error) throw error;
    const d = data as { code: string; host_key: string };
    return { code: d.code, hostKey: d.host_key };
  }

  async setStatus(room: HostRoom, status: RoomStatus) {
    const { error } = await this.db.rpc("set_room_status", { p_code: room.code, p_host_key: room.hostKey, p_status: status });
    if (error) throw error;
  }

  async removePlayer(room: HostRoom, playerId: string) {
    const { error } = await this.db.rpc("remove_player", { p_code: room.code, p_host_key: room.hostKey, p_player_id: playerId });
    if (error) throw error;
  }

  async getRoom(code: string) {
    const { data, error } = await this.db.from("rooms").select("code,status,created_at,started_at,ended_at").eq("code", code).maybeSingle();
    if (error) throw error;
    return data ? toRoom(data as RoomRow) : null;
  }

  async listPlayers(code: string) {
    const { data, error } = await this.db
      .from("players")
      .select("id,nickname,avatar_id,world,mission,completed,stars,score,joined_at,progress_at,finished_at")
      .eq("room_code", code)
      .order("joined_at");
    if (error) throw error;
    return (data as PlayerRow[]).map(toPlayer);
  }

  async join(code: string, nickname: string, avatarId: AvatarId, key?: string): Promise<PlayerTicket | JoinError> {
    const { data, error } = await this.db.rpc("join_room", { p_code: code, p_nickname: nickname, p_avatar: avatarId, p_player_key: key ?? null });
    if (error) {
      if (/room not found/.test(error.message)) return "room not found";
      if (/name taken/.test(error.message)) return "name taken";
      return "offline";
    }
    const d = data as { id: string; player_key: string };
    return { id: d.id, key: d.player_key };
  }

  async report(ticket: PlayerTicket, world: WorldId | null, mission: number, completed: WorldId[]) {
    const { error } = await this.db.rpc("report_progress", {
      p_player_id: ticket.id,
      p_player_key: ticket.key,
      p_world: world,
      p_mission: mission,
      p_completed: completed,
    });
    if (error) throw error;
  }

  watch(code: string, onChange: () => void) {
    const channel = this.db
      .channel(`room-${code}-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "rooms", filter: `code=eq.${code}` }, onChange)
      .on("postgres_changes", { event: "*", schema: "public", table: "players", filter: `room_code=eq.${code}` }, onChange)
      .subscribe();
    // Safety net if the live connection drops (school Wi-Fi): check again every 8 seconds.
    const poll = setInterval(onChange, 8000);
    return () => {
      clearInterval(poll);
      void this.db.removeChannel(channel);
    };
  }
}
