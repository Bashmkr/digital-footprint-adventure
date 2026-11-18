"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DIGI_LINES, type DigiLineId, type DigiMood } from "../digiLines";
import { useSound } from "../sound";

const MOOD_MS = 4000;

/**
 * Digi's line and expression during a mission. Each line shows its own pose
 * (happy for a right answer, encouraging for a wrong one...) for a few seconds,
 * then Digi goes back to `rest` (thinking while the child works).
 */
export function useDigiGuide(first: DigiLineId, rest: DigiMood = "thinking") {
  const { say } = useSound();
  const [line, setLine] = useState<DigiLineId>(first);
  const [mood, setMood] = useState<DigiMood>(DIGI_LINES[first].mood);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const restRef = useRef(rest);
  useEffect(() => {
    restRef.current = rest;
  }, [rest]);

  const speak = useCallback(
    (id: DigiLineId, hold = false) => {
      setLine(id);
      setMood(DIGI_LINES[id].mood);
      say(id);
      if (timer.current) clearTimeout(timer.current);
      if (!hold) timer.current = setTimeout(() => setMood(restRef.current), MOOD_MS);
    },
    [say],
  );

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return { line, mood, speak };
}
