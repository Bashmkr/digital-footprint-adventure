import type { ComponentProps } from "react";
import styles from "./TextField.module.css";

type TextFieldProps = Omit<ComponentProps<"input">, "className"> & {
  id: string;
  /** Visible label text above the field. */
  label: string;
  /** Optional element shown to the right of the label (e.g. a speaker button). */
  labelAddon?: React.ReactNode;
  /** Larger, letter-spaced style for codes. */
  code?: boolean;
  hint?: string;
};

/** Large text input for young students (design system §7.9). */
export function TextField({ id, label, labelAddon, code = false, hint, ...inputProps }: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {labelAddon}
      </div>
      <input
        id={id}
        className={[styles.input, code ? styles.code : ""].join(" ")}
        aria-describedby={hintId}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
