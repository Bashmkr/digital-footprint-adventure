import { NextResponse } from "next/server";
import { scoreOf, type LivePlayer, type LiveRoom } from "@/lib/live/types";
import type { WorldId } from "@/lib/assets";

/**
 * Test-only live server (NEXT_PUBLIC_LIVE_DEMO=1 with `npm run start` on one computer).
 * Keeps rooms in memory, so several browsers can try the live class without Supabase.
 * Turned off (404) unless demo mode is on. Real classes use Supabase.
 */
type Room = LiveRoom & { hostKey: string };
type Player = LivePlayer & { roomCode: string; key: string };
const g = globalThis as unknown as { __dfaDemo?: { rooms: Map<string, Room>; players: Map<string, Player> } };
const db = (g.__dfaDemo ??= { rooms: new Map(), players: new Map() });

const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const publicRoom = ({ hostKey: _h, ...r }: Room): LiveRoom => r; // eslint-disable-line @typescript-eslint/no-unused-vars
const publicPlayer = ({ key: _k, roomCode: _r, ...p }: Player): LivePlayer => p; // eslint-disable-line @typescript-eslint/no-unused-vars
const fail = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

export async function POST(req: Request) {
  if (process.env.NEXT_PUBLIC_LIVE_DEMO !== "1") return fail("not found", 404);
  const a = (await req.json()) as Record<string, string & number & WorldId[]>;
  switch (a.op) {
    case "createRoom": {
      let code = "";
      do code = String(100000 + Math.floor(Math.random() * 900000));
      while (db.rooms.has(code));
      const hostKey = uid();
      db.rooms.set(code, { code, status: "waiting", createdAt: now(), startedAt: null, endedAt: null, hostKey });
      return NextResponse.json({ code, hostKey });
    }
    case "setStatus": {
      const r = db.rooms.get(a.code);
      if (!r || r.hostKey !== a.hostKey) return fail("not allowed", 403);
      r.status = a.status as Room["status"];
      if (r.status === "playing") r.startedAt = r.startedAt ?? now();
      r.endedAt = r.status === "ended" ? now() : null;
      return NextResponse.json({});
    }
    case "removePlayer": {
      if (db.rooms.get(a.code)?.hostKey !== a.hostKey) return fail("not allowed", 403);
      db.players.delete(a.playerId);
      return NextResponse.json({});
    }
    case "getRoom": {
      const r = db.rooms.get(a.code);
      return NextResponse.json({ room: r ? publicRoom(r) : null });
    }
    case "listPlayers": {
      const list = [...db.players.values()].filter((p) => p.roomCode === a.code).sort((x, y) => x.joinedAt.localeCompare(y.joinedAt));
      return NextResponse.json({ players: list.map(publicPlayer) });
    }
    case "join": {
      const room = db.rooms.get(a.code);
      if (!room || room.status === "ended") return NextResponse.json({ error: "room not found" });
      const name = String(a.nickname).trim();
      const existing = [...db.players.values()].find((p) => p.roomCode === a.code && p.nickname.toLowerCase() === name.toLowerCase());
      if (existing) {
        if (a.key && existing.key === a.key) {
          existing.avatarId = a.avatarId as Player["avatarId"];
          return NextResponse.json({ id: existing.id, key: existing.key });
        }
        return NextResponse.json({ error: "name taken" });
      }
      const id = uid();
      const key = a.key || uid();
      db.players.set(id, { id, key, roomCode: a.code, nickname: name, avatarId: a.avatarId as Player["avatarId"], world: null, mission: 0, completed: [], stars: 0, score: 0, joinedAt: now(), progressAt: now(), finishedAt: null });
      return NextResponse.json({ id, key });
    }
    case "report": {
      const p = db.players.get(a.id);
      if (!p || p.key !== a.key) return fail("not allowed", 403);
      const completed = (a.completed ?? []) as WorldId[];
      const world = (a.world || null) as WorldId | null;
      const score = scoreOf(world, Number(a.mission), completed);
      p.world = world;
      p.mission = Number(a.mission);
      p.completed = completed;
      p.stars = Math.min(4, completed.length);
      if (score > p.score) {
        p.score = score;
        p.progressAt = now();
      }
      if (p.stars >= 4 && !p.finishedAt) p.finishedAt = now();
      return NextResponse.json({});
    }
  }
  return fail("unknown");
}
