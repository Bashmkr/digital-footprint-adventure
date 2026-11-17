import { AdventureBackdrop, type BackdropScene } from "./AdventureBackdrop";
import styles from "./AdventureFrame.module.css";

type AdventureFrameProps = {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Background artwork (default: the blurred Footprint Forest). */
  scene?: BackdropScene;
  sceneVariant?: "dusk" | "clear";
};

/**
 * Shared full-screen frame for the student screens (Landing, Join, Lobby):
 * layered adventure backdrop, a game header row and the main area.
 */
export function AdventureFrame({ header, children, className, scene, sceneVariant }: AdventureFrameProps) {
  return (
    <div className={styles.page}>
      <AdventureBackdrop scene={scene} variant={sceneVariant} />
      <header className={styles.header}>{header}</header>
      <main className={[styles.main, className ?? ""].join(" ")}>{children}</main>
    </div>
  );
}
