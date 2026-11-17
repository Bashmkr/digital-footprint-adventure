import { Emblem } from "@/components/game/Emblem";
import { StarCounter } from "@/components/game/StarCounter";
import { Wordmark } from "./Wordmark";
import styles from "./GameHeader.module.css";

/** Compact game HUD for the landing page: crest, wordmark, Cyber Stars 0/4. */
export function GameHeader() {
  return (
    <div className={styles.bar}>
      <div className={styles.brand}>
        <Emblem size={40} />
        <Wordmark size="sm" as="p" />
      </div>
      <StarCounter found={0} total={4} />
    </div>
  );
}
