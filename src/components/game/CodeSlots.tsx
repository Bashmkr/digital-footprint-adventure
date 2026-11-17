import styles from "./CodeSlots.module.css";

type CodeSlotsProps = {
  value: string;
  length: number;
  /** Visible label read by screen readers with the digits. */
  label: string;
};

/** Six big slots showing the room code as it is typed, grouped 3 + 3. */
export function CodeSlots({ value, length, label }: CodeSlotsProps) {
  const digits = value.split("");
  return (
    <div className={styles.slots} role="group" aria-label={label}>
      {Array.from({ length }, (_, i) => {
        const filled = i < digits.length;
        const current = i === digits.length;
        return (
          <span
            key={i}
            className={[styles.slot, filled ? styles.filled : "", current ? styles.current : "", i === 2 ? styles.gapAfter : ""].join(" ")}
            aria-hidden="true"
          >
            {filled ? digits[i] : ""}
          </span>
        );
      })}
      <span className="visually-hidden" aria-live="polite">
        {digits.length === 0 ? "No numbers yet" : digits.join(" ")}
      </span>
    </div>
  );
}
