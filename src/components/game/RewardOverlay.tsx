"use client";

import { useEffect, useRef } from "react";
import { Digi } from "@/components/characters/Digi";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { DIGI_LINES } from "@/lib/digiLines";
import { DIGI_REACTIONS } from "@/lib/digiReactions";
import { useSound } from "@/lib/sound";
import { CyberStar } from "./CyberStar";
import { Sparkle } from "./Sparkle";
import styles from "./RewardOverlay.module.css";

type RewardOverlayProps = {
  open: boolean;
  /** e.g. "World 01: Footprint Forest" */
  worldLabel: string;
  /** Called with the star's position on screen, so it can fly to the counter. */
  onContinue: (from: DOMRect | null) => void;
};

/** Little stars bursting out once from behind the big star. */
const BURST = Array.from({ length: 12 }, (_, i) => ({ angle: i * 30, dist: 90 + (i % 3) * 22, delay: (i % 4) * 40 }));

/**
 * Star celebration after a world is finished: a big Cyber Star with a burst,
 * Digi cheering (Excited), and one clear Continue button back to the map.
 */
export function RewardOverlay({ open, worldLabel, onContinue }: RewardOverlayProps) {
  const star = useRef<HTMLSpanElement>(null);
  const { play, say } = useSound();
  const reaction = DIGI_REACTIONS.starEarned;

  useEffect(() => {
    if (!open) return;
    play("celebrate");
    say(reaction.line);
  }, [open, play, say, reaction.line]);

  const done = () => onContinue(star.current?.getBoundingClientRect() ?? null);

  return (
    <Dialog
      open={open}
      onClose={done}
      title="Cyber Star found!"
      badge={
        <span className={styles.burst} aria-hidden="true">
          <span className={styles.rays} />
          {BURST.map((b, i) => (
            <span
              key={i}
              className={styles.spark}
              style={{ ["--a" as string]: `${b.angle}deg`, ["--d" as string]: `${b.dist}px`, animationDelay: `${300 + b.delay}ms` }}
            >
              {i % 2 ? <Sparkle size={18} color="#FECC56" /> : <CyberStar size={22} />}
            </span>
          ))}
          <span className={styles.star} ref={star}>
            <CyberStar size={132} />
          </span>
        </span>
      }
      actions={
        <span className={styles.actions}>
          <Button size="xl" variant="reward" icon="next" iconPosition="end" sound={null} onClick={done} autoFocus>
            Continue
          </Button>
        </span>
      }
    >
      <div className={styles.body}>
        <Digi mood={reaction.mood} className={styles.digi} sizes="160px" />
        <div className={styles.text}>
          <p className={styles.world}>You finished {worldLabel}</p>
          <p className={styles.line}>{DIGI_LINES[reaction.line].text}</p>
        </div>
      </div>
    </Dialog>
  );
}
