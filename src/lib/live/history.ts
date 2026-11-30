import { readJson, store } from "@/lib/storage";
import type { LivePlayer, LiveRoom } from "./types";

/** A finished room, saved on the teacher's device so its winners can be printed later. */
export type PastPlayer = {
  nickname: string;
  avatarId: string;
  stars: number;
  score: number;
  /** "12:05" when the student finished all 4 worlds. */
  time: string | null;
  /** The name the student typed, when the teacher has corrected it. */
  original?: string;
};

export type PastRoom = {
  /** room code + start time, because codes can be reused after a room is deleted */
  id: string;
  code: string;
  /** ISO date the game ended (or started) */
  date: string;
  /** students in ranking order */
  players: PastPlayer[];
};

const KEY = "dfa.history";
const MAX = 40;

const isPastRoom = (r: unknown): r is PastRoom =>
  !!r && typeof r === "object" && typeof (r as PastRoom).id === "string" && Array.isArray((r as PastRoom).players);

export function readHistory(): PastRoom[] {
  const list = readJson<unknown>(KEY);
  return Array.isArray(list) ? list.filter(isPastRoom) : [];
}

export function findPastRoom(id: string): PastRoom | null {
  return readHistory().find((r) => r.id === id) ?? null;
}

/** "12:05" from milliseconds. */
export const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Save (or update) an ended room with its ranked players. Returns the saved entry. */
export function saveEndedRoom(room: LiveRoom, ranked: LivePlayer[]): PastRoom {
  const started = room.startedAt ? new Date(room.startedAt).getTime() : null;
  const entry: PastRoom = {
    id: `${room.code}-${room.startedAt ?? room.createdAt}`,
    code: room.code,
    date: room.endedAt ?? room.startedAt ?? room.createdAt,
    players: ranked.map((p) => ({
      nickname: p.nickname,
      avatarId: p.avatarId,
      stars: p.stars,
      score: p.score,
      time: p.finishedAt && started ? clock(new Date(p.finishedAt).getTime() - started) : null,
    })),
  };
  // Keep names the teacher already corrected.
  const old = readHistory().find((r) => r.id === entry.id);
  const fixed = new Map((old?.players ?? []).filter((p) => p.original).map((p) => [p.original as string, p.nickname]));
  entry.players = entry.players.map((p) => (fixed.has(p.nickname) ? { ...p, original: p.nickname, nickname: fixed.get(p.nickname) as string } : p));
  const list = readHistory().filter((r) => r.id !== entry.id);
  store.set(KEY, JSON.stringify([entry, ...list].slice(0, MAX)));
  return entry;
}

export function removePastRoom(id: string) {
  store.set(KEY, JSON.stringify(readHistory().filter((r) => r.id !== id)));
}

/** "30 November 2026" */
export const longDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

/** The teacher fixes a student's name (for certificates). Returns the updated list. */
export function renamePastPlayer(id: string, index: number, nickname: string): PastRoom[] {
  const name = nickname.trim().slice(0, 40);
  const list = readHistory().map((r) =>
    r.id !== id || !r.players[index] || !name ? r : { ...r, players: r.players.map((p, i) => (i === index ? { ...p, original: p.original ?? p.nickname, nickname: name } : p)) }
  );
  store.set(KEY, JSON.stringify(list));
  return list;
}
