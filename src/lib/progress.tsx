"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { WORLDS, type WorldId } from "./assets";
import { usePlayer } from "./player";
import { reportLive } from "./live/report";
import { readJson, store } from "./storage";

/**
 * Adventure progress, saved on this device (localStorage) for each student
 * (room code + nickname), so stars survive a refresh or closing the browser and
 * classmates sharing a Chromebook keep their own stars. There is no backend:
 * progress is not synced to other devices.
 *
 * Rules: World 1 is open from the start. Each world opens when the one before it
 * is finished. Every finished world earns one Cyber Star.
 */
export type WorldState = "locked" | "ready" | "completed";

type ProgressContextValue = {
  /** Finished worlds, in adventure order. */
  completed: readonly WorldId[];
  /** False until this student's saved progress has been read. */
  loaded: boolean;
  stars: number;
  stateOf: (id: WorldId) => WorldState;
  /** The world the student should play next (null when all four are finished). */
  current: WorldId | null;
  /** The world finished most recently in this tab (to celebrate on the map once). */
  justCompleted: WorldId | null;
  /** True when the star was already celebrated inside the world, so the map only shows the unlock. */
  justCelebrated: boolean;
  /** Marks a world finished. `celebrated`: the world already showed its own star celebration. */
  completeWorld: (id: WorldId, opts?: { celebrated?: boolean }) => void;
  clearJustCompleted: () => void;
};

const STORAGE_KEY = "dfa.progress";
const keyFor = (owner: string) => `${STORAGE_KEY}:${owner}`;
const ORDER = WORLDS.map((w) => w.id);

const ProgressContext = createContext<ProgressContextValue | null>(null);

type Stored = { owner: string; completed: WorldId[] };

const ownerOf = (p: { roomCode: string; nickname: string } | null) => (p ? `${p.roomCode}:${p.nickname}` : "");

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { player, ready } = usePlayer();
  const owner = ownerOf(player);
  const [completed, setCompleted] = useState<WorldId[]>([]);
  const [justCompleted, setJustCompleted] = useState<WorldId | null>(null);
  const [justCelebrated, setJustCelebrated] = useState(false);
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  // Load progress for this student; a different student (or no student) starts fresh.
  useEffect(() => {
    if (!ready) return;
    let next: WorldId[] = [];
    if (owner) {
      // This student's saved stars; older versions kept one student in "dfa.progress".
      const saved = readJson<WorldId[]>(keyFor(owner));
      const legacy = readJson<Stored>(STORAGE_KEY);
      const list = Array.isArray(saved) ? saved : legacy && legacy.owner === owner && Array.isArray(legacy.completed) ? legacy.completed : [];
      next = ORDER.filter((id) => list.includes(id));
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompleted(next);
    setLoadedFor(owner);
    reportLive(player, { completed: next });
  }, [ready, owner, player]);

  const save = useCallback(
    (list: WorldId[]) => {
      if (owner) store.set(keyFor(owner), JSON.stringify(list));
    },
    [owner],
  );

  const stateOf = useCallback(
    (id: WorldId): WorldState => {
      if (completed.includes(id)) return "completed";
      const i = ORDER.indexOf(id);
      return i === 0 || completed.includes(ORDER[i - 1]) ? "ready" : "locked";
    },
    [completed],
  );

  const completeWorld = useCallback(
    (id: WorldId, opts?: { celebrated?: boolean }) => {
      // Playing a finished world again earns no new star and shows no unlock.
      if (completed.includes(id)) return;
      setCompleted((prev) => {
        if (prev.includes(id)) return prev;
        const next = ORDER.filter((w) => w === id || prev.includes(w));
        save(next);
        reportLive(player, { completed: next, world: null, mission: 0 });
        return next;
      });
      setJustCompleted(id);
      setJustCelebrated(Boolean(opts?.celebrated));
    },
    [save, completed, player],
  );

  const value = useMemo<ProgressContextValue>(() => {
    const current = ORDER.find((id) => stateOf(id) === "ready") ?? null;
    return {
      completed,
      loaded: ready && loadedFor === owner,
      stars: completed.length,
      stateOf,
      current,
      justCompleted,
      justCelebrated,
      completeWorld,
      clearJustCompleted: () => {
        setJustCompleted(null);
        setJustCelebrated(false);
      },
    };
  }, [completed, ready, loadedFor, owner, stateOf, justCompleted, justCelebrated, completeWorld]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside <ProgressProvider>");
  return ctx;
}
