"use client";

import { useCallback, useEffect, useState } from "react";
import type { WorldId } from "../assets";
import { usePlayer } from "../player";
import { reportLive } from "../live/report";
import { readJson, store } from "../storage";

/**
 * Where a student is inside a world, saved on this device with their other
 * progress, so leaving for the map (or refreshing) resumes at the start of the
 * mission they were on.
 *   0 = story, 1..n = mission n, cleared when the world is finished.
 */
const KEY = "dfa.missions";

type Stored = { owner: string; steps: Partial<Record<WorldId, number>> };

const keyFor = (owner: string) => `${KEY}:${owner}`;

function read(owner: string): Stored {
  const s = readJson<Stored>(keyFor(owner)) ?? readJson<Stored>(KEY);
  if (s && s.owner === owner && s.steps && typeof s.steps === "object") return s;
  return { owner, steps: {} };
}

export function useMissionStep(worldId: WorldId) {
  const { player, ready } = usePlayer();
  const owner = player ? `${player.roomCode}:${player.nickname}` : "";
  const [step, setStepState] = useState<number | null>(null);

  useEffect(() => {
    if (!ready) return;
    const at = read(owner).steps[worldId] ?? 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStepState(at);
    reportLive(player, { world: worldId, mission: at });
  }, [ready, owner, worldId, player]);

  const setStep = useCallback(
    (n: number | null) => {
      setStepState(n ?? 0);
      const s = read(owner);
      if (n === null) delete s.steps[worldId];
      else s.steps[worldId] = n;
      if (owner) store.set(keyFor(owner), JSON.stringify(s));
      if (n !== null) reportLive(player, { world: worldId, mission: n });
    },
    [owner, worldId, player],
  );

  return { step, setStep };
}
