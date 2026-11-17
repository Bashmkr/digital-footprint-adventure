import styles from "./ScreenShell.module.css";

type ScreenShellProps = {
  children: React.ReactNode;
  /** Optional top bar content (wordmark, player badge). */
  header?: React.ReactNode;
  className?: string;
};

/**
 * Full-screen frame for the student screens: Dark Teal adventure gradient
 * (design system §4.4 `bg.primary`), edge margins and a header row.
 */
export function ScreenShell({ children, header, className }: ScreenShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.glow} aria-hidden="true" />
      {header && <header className={styles.header}>{header}</header>}
      <main className={[styles.main, className ?? ""].join(" ")}>{children}</main>
    </div>
  );
}
