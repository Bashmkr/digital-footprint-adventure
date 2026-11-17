"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DIGI } from "@/lib/assets";
import { CharacterImage } from "./CharacterImage";
import styles from "./DigiReactions.module.css";

const REACTIONS = ["hop", "wiggle", "glow", "wave"] as const;
type Reaction = (typeof REACTIONS)[number] | "idle" | "enter";

type TappableDigiProps = {
  /** Called once per accepted tap (after the cooldown), with the tap number. */
  onReact?: (count: number) => void;
  /** Minimum time between reactions, so fast tapping doesn't stack (ms). */
  cooldownMs?: number;
  /** Play one welcome wave when Digi appears. */
  enter?: boolean;
  className?: string;
  sizes?: string;
};

const IDLE_AFTER_MS = 20000;

/**
 * Digi as a tappable character (lobby). Each tap plays the next simple reaction:
 * hop, wiggle, glow, wave. Short (≤ 600 ms), never looping; one small idle
 * hop after 20 s without taps invites the child to try.
 */
export function TappableDigi({ onReact, cooldownMs = 1500, enter = false, className, sizes }: TappableDigiProps) {
  const [reaction, setReaction] = useState<Reaction | null>(enter ? "enter" : null);
  const [count, setCount] = useState(0);
  const lastTap = useRef(-Infinity);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setReaction("idle"), IDLE_AFTER_MS);
  }, []);

  useEffect(() => {
    scheduleIdle();
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [scheduleIdle]);

  const tap = () => {
    const now = performance.now();
    if (now - lastTap.current < cooldownMs) return;
    lastTap.current = now;
    const next = count + 1;
    setCount(next);
    setReaction(REACTIONS[(next - 1) % REACTIONS.length]);
    onReact?.(next);
    scheduleIdle();
  };

  return (
    <button
      type="button"
      className={[styles.digi, className ?? ""].join(" ")}
      onClick={tap}
      aria-label="Tap Digi"
      data-reactions={count}
    >
      <span
        key={`${reaction}-${count}`}
        className={[styles.body, reaction ? styles[reaction] : ""].join(" ")}
        onAnimationEnd={() => setReaction(null)}
      >
        <CharacterImage image={DIGI.image} alt={DIGI.alt} sizes={sizes} priority className={styles.img} />
      </span>
    </button>
  );
}
