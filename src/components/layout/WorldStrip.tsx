import { WORLDS } from "@/lib/assets";
import styles from "./WorldStrip.module.css";

/**
 * The four worlds as decorative thumbnails (design system §2.3: the welcome
 * screen uses the gradient with cropped world backgrounds; no new artwork).
 * Not interactive in Phase 1.
 */
export function WorldStrip() {
  return (
    <ol className={styles.strip} aria-label="The four worlds of the adventure">
      {WORLDS.map((world, index) => (
        <li key={world.id} className={styles.world} style={{ ["--accent" as string]: world.accent }}>
          <img
            src={world.thumb}
            alt=""
            width={640}
            height={357}
            className={styles.thumb}
            style={{ objectPosition: world.focus }}
            loading="eager"
          />
          <span className={styles.name}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            {world.name}
          </span>
        </li>
      ))}
    </ol>
  );
}
