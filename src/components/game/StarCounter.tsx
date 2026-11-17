import { CyberStar } from "./CyberStar";
import styles from "./StarCounter.module.css";

type StarCounterProps = {
  found?: number;
  total?: number;
};

/** HUD pill showing Cyber Stars collected, e.g. 0/4 (design system §7.7). */
export function StarCounter({ found = 0, total = 4 }: StarCounterProps) {
  return (
    <div className={styles.counter} role="img" aria-label={`Cyber Stars found: ${found} of ${total}`}>
      <span className={styles.bigStar}>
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
