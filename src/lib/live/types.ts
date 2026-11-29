import type { AvatarId, WorldId } from "../assets";

export type RoomStatus = "waiting" | "playing" | "ended";

export type LiveRoom = {
  code: string;
  status: RoomStatus;
  createdAt: string;
  startedAt: string | null;
  endedAt: string | null;
};

export type LivePlayer = {
  id: string;
  nickname: string;
  avatarId: AvatarId;
  /** World the student is in now (null on the map or in the lobby). */
  world: WorldId | null;
  /** 0 = story, 1..4 = mission. */
  mission: number;
  completed: WorldId[];
  stars: number;
  /** 4 per finished world + missions finished in the current world (0..16). */
  score: number;
  joinedAt: string;
  /** When the score last went up (ties go to whoever got there first). */
  progressAt: string;
  finishedAt: string | null;
};

export type HostRoom = { code: string; hostKey: string };
export type PlayerTicket = { id: string; key: string };

export type JoinError = "room not found" | "name taken" | "offline";

/** The live class server: Supabase in production, a same-browser demo for testing. */
export interface LiveBackend {
  readonly kind: "supabase" | "demo";
  createRoom(): Promise<HostRoom>;
  setStatus(room: HostRoom, status: RoomStatus): Promise<void>;
  removePlayer(room: HostRoom, playerId: string): Promise<void>;
  getRoom(code: string): Promise<LiveRoom | null>;
  listPlayers(code: string): Promise<LivePlayer[]>;
  join(code: string, nickname: string, avatarId: AvatarId, key?: string): Promise<PlayerTicket | JoinError>;
  report(ticket: PlayerTicket, world: WorldId | null, mission: number, completed: WorldId[]): Promise<void>;
  /** Calls back whenever the room or its players change. Returns a function that stops watching. */
  watch(code: string, onChange: () => void): () => void;
}

/** Points for the ranking (same rule as the database function report_progress). */
export function scoreOf(world: WorldId | null, mission: number, completed: readonly WorldId[]): number {
  const inWorld = world && !completed.includes(world) ? Math.max(0, Math.min(3, mission - 1)) : 0;
  return Math.min(16, completed.length * 4 + inWorld);
}

/** Ranking: finished first (fastest first), then most progress, then who got there first. */
export function rankPlayers(players: readonly LivePlayer[]): LivePlayer[] {
  return [...players].sort((a, b) => {
    if (a.finishedAt && b.finishedAt) return a.finishedAt.localeCompare(b.finishedAt);
    if (a.finishedAt) return -1;
    if (b.finishedAt) return 1;
    if (b.score !== a.score) return b.score - a.score;
    return a.progressAt.localeCompare(b.progressAt);
  });
}
