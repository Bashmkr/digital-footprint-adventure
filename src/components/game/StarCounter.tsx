import { CyberStar } from "./CyberStar";
import styles from "./StarCounter.module.css";

type StarCounterProps = {
  found?: number;
  total?: number;
  /** Changes when a star has just landed: the counter gives one happy bounce. */
  bump?: number;
};

/** HUD pill showing Cyber Stars collected, e.g. 0/4 (design system §7.7). */
export function StarCounter({ found = 0, total = 4, bump = 0 }: StarCounterProps) {
  return (
    <div
      key={bump}
      className={[styles.counter, bump ? styles.bump : ""].join(" ")}
      role="img"
      aria-label={`Cyber Stars found: ${found} of ${total}`}
      data-star-counter
    >
      <span className={styles.bigStar} data-star-target>
        <CyberStar size={40} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>Cyber Stars</span>
        <span className={styles.slots}>
          {Array.from({ length: total }, (_, i) => (
            <CyberStar key={i} size={26} state={i < found ? "found" : "empty"} />
          ))}
        </span>
      </span>
      <span className={styles.count}>
        {found}
        <span className={styles.of}>/{total}</span>
      </span>
    </div>
  );
}
