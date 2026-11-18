import { Footprint } from "@/components/game/Footprint";
import styles from "./MissionTrail.module.css";

type MissionTrailProps = {
  /** Short mission names, in order. */
  steps: string[];
  /** Zero-based current mission (steps.length when all are done). */
  current: number;
};

/** Progress indicator: one footprint per mission; finished ones glow. */
export function MissionTrail({ steps, current }: MissionTrailProps) {
  const label = current >= steps.length ? "All missions done" : `Mission ${current + 1} of ${steps.length}: ${steps[current]}`;
  return (
    <ol className={styles.trail} aria-label={label}>
      {steps.map((name, i) => {
        const state = i < current ? "done" : i === current ? "current" : "todo";
        return (
          <li key={name} className={[styles.step, styles[state]].join(" ")} aria-current={i === current ? "step" : undefined} title={name}>
            {state === "done" ? <Footprint size={34} state="glow" flip={i % 2 === 1} /> : <span className={styles.n}>{i + 1}</span>}
          </li>
        );
      })}
    </ol>
  );
}
