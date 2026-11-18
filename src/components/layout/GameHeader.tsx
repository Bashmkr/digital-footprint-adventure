import { Emblem } from "@/components/game/Emblem";
import { Wordmark } from "./Wordmark";
import styles from "./GameHeader.module.css";

type GameHeaderProps = {
  /** Shown before the crest (e.g. the Lobby's Leave button). */
  start?: React.ReactNode;
  /** Right-hand HUD items (Cyber Stars, step dots, player badge, sound). */
  end?: React.ReactNode;
  /** Header floats over artwork: the brand gets a solid plaque so it stays readable. */
  overlay?: boolean;
};

/** Compact game HUD bar shared by the student screens. */
export function GameHeader({ start, end, overlay = false }: GameHeaderProps) {
  return (
    <div className={[styles.bar, overlay ? styles.overlay : ""].join(" ")}>
      <div className={styles.brand}>
        {start}
        <Emblem size={40} />
        <span className={styles.wordmark}>
          <Wordmark size="sm" as="p" />
        </span>
      </div>
      {end && <div className={styles.end}>{end}</div>}
    </div>
  );
}
