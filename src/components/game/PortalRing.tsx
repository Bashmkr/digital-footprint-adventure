import { WORLDS } from "@/lib/assets";
import styles from "./PortalRing.module.css";

/**
 * The round portal looking into the first world (Footprint Forest, approved art).
 * Sized by the parent's --portal CSS variable; positioned by the parent.
 */
export function PortalRing({ className }: { className?: string }) {
  const world = WORLDS[0];
  return (
    <div className={[styles.wrap, className ?? ""].join(" ")} aria-hidden="true">
      <div className={styles.orbit} />
      <div className={styles.portal}>
        <div className={styles.ring} />
        <div className={styles.window}>
          <img
            src={world.medium}
            srcSet={`${world.thumb} 640w, ${world.medium} 1366w`}
            sizes="40vw"
            alt=""
            className={styles.world}
            style={{ objectPosition: "50% 62%" }}
          />
        </div>
      </div>
    </div>
  );
}

/** Glowing hover pad a character stands on. Sized by --pad-w on the parent. */
export function HoverPad({ className }: { className?: string }) {
  return <div className={[styles.pad, className ?? ""].join(" ")} aria-hidden="true" />;
}
