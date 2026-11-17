import { CyberStar } from "@/components/game/CyberStar";
import { WORLDS } from "@/lib/assets";
import styles from "./WorldStrip.module.css";

/**
 * The four adventure worlds as portal cards, using the approved backgrounds.
 * Decorative in Phase 1 (not clickable). Each shows its number, name and
 * the empty Cyber Star slot waiting to be found there.
 */
export function WorldStrip() {
  return (
    <ol className={styles.strip} aria-label="The four worlds of the adventure">
      {WORLDS.map((world, index) => (
        <li key={world.id} className={styles.card} style={{ ["--accent" as string]: world.accent }}>
          <div className={styles.frame}>
            <img
              src={world.thumb}
              srcSet={`${world.thumb} 640w, ${world.medium} 1366w`}
              sizes="(max-width: 899px) 48vw, 25vw"
              alt=""
              width={640}
              height={357}
              className={styles.art}
              style={{ objectPosition: world.focus }}
              loading="eager"
            />
            <span className={styles.shine} aria-hidden="true" />
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.star} aria-hidden="true">
              <CyberStar size={30} state="empty" />
            </span>
          </div>
          <span className={styles.label}>
            <span className="visually-hidden">World {index + 1}: </span>
            {world.name}
          </span>
        </li>
      ))}
    </ol>
  );
}
