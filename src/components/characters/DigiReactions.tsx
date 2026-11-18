"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DIGI } from "@/lib/assets";
import { useSound } from "@/lib/sound";
import type { DigiMood } from "@/lib/digiLines";
import { digiPoseFor, preloadDigiPoses } from "@/lib/digiMood";
import moodStyles from "./DigiMood.module.css";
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
  /** Expression state shown with the reaction (see DigiMood.module.css). */
  mood?: DigiMood;
  className?: string;
  sizes?: string;
};

/** While nobody taps, Digi does a small head tilt about every 12 s. */
const IDLE_AFTER_MS = 12000;

/**
 * Digi as a tappable character (lobby). Each tap plays the next simple reaction:
 * hop, wiggle, glow, wave. Short (≤ 600 ms), never looping; a small idle
 * head tilt about every 12 s without taps invites the child to try.
 */
export function TappableDigi({ onReact, cooldownMs = 1500, enter = false, mood = "waiting", className, sizes }: TappableDigiProps) {
  const pose = digiPoseFor(mood);
  const [reaction, setReaction] = useState<Reaction | null>(enter ? "enter" : null);
  const [count, setCount] = useState(0);
  const lastTap = useRef(-Infinity);
  const { play } = useSound();
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(function idle() {
      setReaction("idle");
      idleTimer.current = setTimeout(idle, IDLE_AFTER_MS);
    }, IDLE_AFTER_MS);
  }, []);

  useEffect(preloadDigiPoses, []);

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
    play("digi");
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
      <span key={mood} className={[moodStyles.layer, moodStyles[mood]].join(" ")} data-mood={mood}>
        <span
          key={`${reaction}-${count}`}
          className={[styles.body, reaction ? styles[reaction] : ""].join(" ")}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setReaction(null);
          }}
        >
          <CharacterImage
            image={pose}
            alt={DIGI.alt}
            sizes={sizes}
            priority
            className={styles.img}
            style={pose.scale !== 1 ? { height: `${pose.scale * 100}%` } : undefined}
          />
        </span>
      </span>
    </button>
  );
}
