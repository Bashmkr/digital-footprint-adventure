import { DigiBadge } from "@/components/game/DigiBadge";
import { Wordmark } from "./Wordmark";
import styles from "./GameHeader.module.css";

type GameHeaderProps = {
  /** Shown before the crest (e.g. the Lobby's Leave button). */
  start?: React.ReactNode;
  /** Right-hand HUD items (Cyber Stars, step dots, player badge, sound). */
  end?: React.ReactNode;
  /** Header floats over artwork: the brand gets a solid plaque so it stays readable. */
  overlay?: boolean;
  /** Replaces the crest and wordmark (e.g. a mission's progress trail). */
  middle?: React.ReactNode;
};

/** Compact game HUD bar shared by the student screens. */
export function GameHeader({ start, end, overlay = false, middle }: GameHeaderProps) {
  return (
    <div className={[styles.bar, overlay ? styles.overlay : ""].join(" ")}>
      <div className={styles.brand}>
        {start}
        {middle ?? (
          <>
            <DigiBadge size={48} />
            <span className={styles.wordmark}>
              <Wordmark size="sm" as="p" />
            </span>
          </>
        )}
      </div>
      {end && <div className={styles.end}>{end}</div>}
    </div>
  );
}
