import { Icon } from "@/components/ui/Icon";
import styles from "./StepDots.module.css";

type StepDotsProps = {
  total: number;
  /** Zero-based current step. */
  current: number;
};

/** Small progress dots for the join steps; done steps show a check (§7.6). */
export function StepDots({ total, current }: StepDotsProps) {
  return (
    <ol className={styles.dots} aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const state = i < current ? styles.done : i === current ? styles.current : "";
        return (
          <li key={i} className={[styles.dot, state].join(" ")} aria-current={i === current ? "step" : undefined}>
            {i < current ? <Icon name="check" size={20} /> : <span>{i + 1}</span>}
          </li>
        );
      })}
    </ol>
  );
}
