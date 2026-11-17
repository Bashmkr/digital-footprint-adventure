"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./NumberKeypad.module.css";

type NumberKeypadProps = {
  value: string;
  length: number;
  onChange: (next: string) => void;
  /** Called by the check key (or Enter) when all digits are in. */
  onSubmit: () => void;
};

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Large on-screen number keypad (decision 3). The device keyboard never opens.
 * A physical keyboard still works (digits, Backspace, Enter), and pasting a code works.
 */
export function NumberKeypad({ value, length, onChange, onSubmit }: NumberKeypadProps) {
  const complete = value.length === length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^\d$/.test(e.key)) {
        if (value.length < length) onChange(value + e.key);
        e.preventDefault();
      } else if (e.key === "Backspace") {
        onChange(value.slice(0, -1));
        e.preventDefault();
      } else if (e.key === "Enter" && complete) {
        onSubmit();
        e.preventDefault();
      }
    };
    const onPaste = (e: ClipboardEvent) => {
      const text = e.clipboardData?.getData("text") ?? "";
      const digits = text.replace(/\D/g, "").slice(0, length);
      if (digits) {
        onChange(digits);
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("paste", onPaste);
    };
  }, [value, length, complete, onChange, onSubmit]);

  const press = (digit: string) => {
    if (value.length < length) onChange(value + digit);
  };

  return (
    <div className={styles.pad} role="group" aria-label="Number keypad">
      {DIGITS.map((d) => (
        <button key={d} type="button" className={styles.key} onClick={() => press(d)} disabled={complete}>
          {d}
        </button>
      ))}
      <button
        type="button"
        className={[styles.key, styles.delete].join(" ")}
        onClick={() => onChange(value.slice(0, -1))}
        disabled={value.length === 0}
        aria-label="Delete last number"
      >
        <Icon name="backspace" size={36} />
      </button>
      <button type="button" className={styles.key} onClick={() => press("0")} disabled={complete}>
        0
      </button>
      <button
        type="button"
        className={[styles.key, styles.ok, complete ? styles.ready : ""].join(" ")}
        onClick={onSubmit}
        disabled={!complete}
        aria-label="Room code done"
      >
        <Icon name="check" size={40} />
      </button>
    </div>
  );
}
