import { CyberStar } from "@/components/game/CyberStar";
import { WORLDS } from "@/lib/assets";
import { Digi } from "./Digi";
import styles from "./DigiPortal.module.css";

/**
 * Hero stage: Digi stands on a glowing hover-pad in front of a round portal
 * that looks into the first world (Footprint Forest, approved artwork).
 * Four empty Cyber Star outlines float around the portal: the mission.
 */
export function DigiPortal({ className }: { className?: string }) {
  const firstWorld = WORLDS[0];
  return (
    <div className={[styles.stage, className ?? ""].join(" ")}>
      <div className={styles.orbit} aria-hidden="true" />
      <div className={styles.portal} aria-hidden="true">
        <div className={styles.ring} />
        <div className={styles.window}>
          <img
            src={firstWorld.medium}
            srcSet={`${firstWorld.thumb} 640w, ${firstWorld.medium} 1366w`}
            sizes="40vw"
            alt=""
            className={styles.world}
            style={{ objectPosition: "50% 62%" }}
          />
        </div>
      </div>

      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={[styles.ghostStar, styles[`star${i}`]].join(" ")} aria-hidden="true">
          <CyberStar size={46} state="empty" />
        </span>
      ))}

      <div className={styles.pad} aria-hidden="true" />
      <Digi className={styles.digi} priority greet sizes="(max-width: 900px) 40vw, 26vw" />
    </div>
  );
}
