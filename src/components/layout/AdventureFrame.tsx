import { AdventureBackdrop, type BackdropScene } from "./AdventureBackdrop";
import styles from "./AdventureFrame.module.css";

type AdventureFrameProps = {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Background artwork (default: the blurred Footprint Forest). */
  scene?: BackdropScene;
  sceneVariant?: "dusk" | "clear";
  /** Full-screen content with the header floating on top (the island map). */
  immersive?: boolean;
  /** CSS filter on the artwork (e.g. a faded forest that comes back to life). */
  sceneFilter?: string;
  /** Exactly one screen tall: the content must fit (game screens). */
  fixed?: boolean;
  /** Decoration drawn over the artwork but behind the content (e.g. a world coming back to life). */
  sceneOverlay?: React.ReactNode;
};

/**
 * Shared full-screen frame for the student screens (Landing, Join, Lobby):
 * layered adventure backdrop, a game header row and the main area.
 */
export function AdventureFrame({ header, children, className, scene, sceneVariant, immersive = false, sceneFilter, fixed = false, sceneOverlay }: AdventureFrameProps) {
  return (
    <div className={[styles.page, immersive ? styles.immersive : "", fixed ? styles.fixed : ""].join(" ")}>
      <AdventureBackdrop scene={scene} variant={sceneVariant} filter={sceneFilter} />
      {sceneOverlay}
      <header className={styles.header}>{header}</header>
      <main className={[styles.main, className ?? ""].join(" ")}>{children}</main>
    </div>
  );
}
