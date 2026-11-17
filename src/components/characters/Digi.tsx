"use client";

import { useEffect } from "react";
import { DIGI } from "@/lib/assets";
import type { DigiMood } from "@/lib/digiLines";
import { digiPoseFor, preloadDigiPoses } from "@/lib/digiMood";
import { CharacterImage } from "./CharacterImage";
import moodStyles from "./DigiMood.module.css";
import styles from "./Digi.module.css";

type DigiProps = {
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** One gentle bounce when Digi appears (no looping animation, §6.6). */
  greet?: boolean;
  /** Expression state: picks the approved squirrel pose and a short motion. */
  mood?: DigiMood;
};

/** Digi the digital squirrel, the main mascot (design system §10.1). */
export function Digi({ className, sizes, priority, greet = false, mood }: DigiProps) {
  const pose = digiPoseFor(mood);
  useEffect(preloadDigiPoses, []);
  return (
    <div className={[styles.digi, greet ? styles.greet : "", className ?? ""].join(" ")} data-mood={mood ?? "standing"}>
      <span key={mood ?? "none"} className={[moodStyles.layer, mood ? moodStyles[mood] : ""].join(" ")}>
        <CharacterImage
          image={pose}
          alt={DIGI.alt}
          sizes={sizes}
          priority={priority}
          className={styles.img}
          style={pose.scale !== 1 ? { height: `${pose.scale * 100}%`, maxHeight: "none" } : undefined}
        />
      </span>
      <span className={styles.shadow} aria-hidden="true" />
    </div>
  );
}
