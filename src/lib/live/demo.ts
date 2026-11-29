import type { AvatarId, WorldId } from "../assets";
import type { HostRoom, JoinError, LiveBackend, LivePlayer, LiveRoom, PlayerTicket, RoomStatus } from "./types";

/**
 * Test-only live server client (NEXT_PUBLIC_LIVE_DEMO=1): talks to the in-memory
 * server at /api/demo-live, so several browsers on one test machine can play
 * a live class without Supabase. Updates are checked every second.
 */
async function call<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch("/api/demo-live", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`demo live ${res.status}`);
  return (await res.json()) as T;
}

export class DemoLive implements LiveBackend {
  readonly kind = "demo" as const;
  createRoom() {
    return call<HostRoom>({ op: "createRoom" });
  }
  async setStatus(room: HostRoom, status: RoomStatus) {
    await call({ op: "setStatus", ...room, status });
  }
  async removePlayer(room: HostRoom, playerId: string) {
    await call({ op: "removePlayer", ...room, playerId });
  }
  async getRoom(code: string) {
    return (await call<{ room: LiveRoom | null }>({ op: "getRoom", code })).room;
  }
  async listPlayers(code: string) {
    return (await call<{ players: LivePlayer[] }>({ op: "listPlayers", code })).players;
  }
  async join(code: string, nickname: string, avatarId: AvatarId, key?: string): Promise<PlayerTicket | JoinError> {
    const r = await call<{ id?: string; key?: string; error?: JoinError }>({ op: "join", code, nickname, avatarId, key });
    return r.error ?? { id: r.id!, key: r.key! };
  }
  async report(ticket: PlayerTicket, world: WorldId | null, mission: number, completed: WorldId[]) {
    await call({ op: "report", ...ticket, world, mission, completed });
  }
  watch(_code: string, onChange: () => void) {
    const t = setInterval(onChange, 1000);
    return () => clearInterval(t);
  }
}
