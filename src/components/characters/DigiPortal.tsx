import { CyberStar } from "@/components/game/CyberStar";
import { HoverPad, PortalRing } from "@/components/game/PortalRing";
import type { DigiMood } from "@/lib/digiLines";
import { Digi } from "./Digi";
import styles from "./DigiPortal.module.css";

/**
 * Landing hero stage: Digi on a hover pad in front of the Footprint Forest portal,
 * with four empty Cyber Stars floating around it (the mission).
 */
export function DigiPortal({ className, mood }: { className?: string; mood?: DigiMood }) {
  return (
    <div className={[styles.stage, className ?? ""].join(" ")}>
      <PortalRing className={styles.portal} />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={[styles.ghostStar, styles[`star${i}`]].join(" ")} aria-hidden="true">
          <CyberStar size={46} state="empty" />
        </span>
      ))}
      <HoverPad className={styles.pad} />
      <Digi className={styles.digi} priority greet mood={mood} sizes="(max-width: 900px) 40vw, 26vw" />
    </div>
  );
}
