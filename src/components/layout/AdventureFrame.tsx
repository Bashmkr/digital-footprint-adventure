import { AdventureBackdrop } from "./AdventureBackdrop";
import styles from "./AdventureFrame.module.css";

type AdventureFrameProps = {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/**
 * Shared full-screen frame for the student screens (Landing, Join, Lobby):
 * layered adventure backdrop, a game header row and the main area.
 */
export function AdventureFrame({ header, children, className }: AdventureFrameProps) {
  return (
    <div className={styles.page}>
      <AdventureBackdrop />
      <header className={styles.header}>{header}</header>
      <main className={[styles.main, className ?? ""].join(" ")}>{children}</main>
    </div>
  );
}
