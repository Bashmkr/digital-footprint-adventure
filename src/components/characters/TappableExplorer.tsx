"use client";

import { useState } from "react";
import { useSound } from "@/lib/sound";
import { Sparkle } from "@/components/game/Sparkle";
import type { Avatar } from "@/lib/assets";
import { CharacterImage } from "./CharacterImage";
import styles from "./TappableExplorer.module.css";

type TappableExplorerProps = {
  avatar: Avatar;
  /** Drop onto the pad when it first appears (lobby entrance). */
  enter?: boolean;
  /** Called on each tap (e.g. Digi says something nice). */
  onTap?: () => void;
  className?: string;
  sizes?: string;
};

const SPARKS = [
  { x: "8%", y: "18%", c: "#FECC56" },
  { x: "86%", y: "12%", c: "#00CEFA" },
  { x: "2%", y: "52%", c: "#02D576" },
  { x: "92%", y: "48%", c: "#FECC56" },
  { x: "48%", y: "-4%", c: "#FFFFFF" },
];

/** The child's chosen explorer: taps make it hop with a small sparkle burst. */
export function TappableExplorer({ avatar, enter = false, onTap, className, sizes }: TappableExplorerProps) {
  const [taps, setTaps] = useState(0);
  const { play } = useSound();
  return (
    <button
      type="button"
      className={[styles.explorer, className ?? ""].join(" ")}
      onClick={() => {
        play("digi");
        setTaps((n) => n + 1);
        onTap?.();
      }}
      aria-label="Tap your explorer"
    >
      <span key={taps} className={[styles.body, taps > 0 ? styles.hop : enter ? styles.enter : ""].join(" ")}>
        <CharacterImage image={avatar.image} alt={avatar.alt} sizes={sizes} priority className={styles.img} />
      </span>
      {taps > 0 && (
        <span key={`s${taps}`} className={styles.sparks} aria-hidden="true">
          {SPARKS.map((s, i) => (
            <Sparkle key={i} size={22} color={s.c} className={styles.spark} style={{ left: s.x, top: s.y }} />
          ))}
        </span>
      )}
    </button>
  );
}
