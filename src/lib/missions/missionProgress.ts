"use client";

import { useCallback, useEffect, useState } from "react";
import type { WorldId } from "../assets";
import { usePlayer } from "../player";

/**
 * Where a student is inside a world, saved with their other progress in this
 * browser tab (sessionStorage), so leaving for the map and coming back resumes
 * at the start of the mission they were on.
 *   0 = story, 1..n = mission n, cleared when the world is finished.
 */
const KEY = "dfa.missions";

type Stored = { owner: string; steps: Partial<Record<WorldId, number>> };

function read(owner: string): Stored {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    const s = raw ? (JSON.parse(raw) as Stored) : null;
    if (s && s.owner === owner && s.steps && typeof s.steps === "object") return s;
  } catch {
    // Storage blocked: progress lives in memory only.
  }
  return { owner, steps: {} };
}

export function useMissionStep(worldId: WorldId) {
  const { player, ready } = usePlayer();
  const owner = player ? `${player.roomCode}:${player.nickname}` : "";
  const [step, setStepState] = useState<number | null>(null);

  useEffect(() => {
    if (!ready) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStepState(read(owner).steps[worldId] ?? 0);
  }, [ready, owner, worldId]);

  const setStep = useCallback(
    (n: number | null) => {
      setStepState(n ?? 0);
      try {
        const s = read(owner);
        if (n === null) delete s.steps[worldId];
        else s.steps[worldId] = n;
        if (owner) window.sessionStorage.setItem(KEY, JSON.stringify(s));
      } catch {
        // Ignore.
      }
    },
    [owner, worldId],
  );

  return { step, setStep };
}
