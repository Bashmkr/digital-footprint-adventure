import styles from "./Wordmark.module.css";

type WordmarkProps = {
  size?: "lg" | "sm";
  as?: "h1" | "p";
};

/** Typeset project wordmark until a logo is supplied (design system §3.2). */
export function Wordmark({ size = "lg", as: Tag = "h1" }: WordmarkProps) {
  return (
    <Tag className={[styles.wordmark, styles[size]].join(" ")}>
      <span className={styles.top}>Digital Footprint</span>
      <span className={styles.bottom}>Adventure</span>
    </Tag>
  );
}
