"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useSound } from "@/lib/sound";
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
  // Which key flashes, plus a counter so the same key can flash again.
  const [flash, setFlash] = useState<{ key: string; n: number } | null>(null);
  const [nudges, setNudges] = useState(0);
  const flashKey = (key: string) => setFlash((f) => ({ key, n: (f?.n ?? 0) + 1 }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^\d$/.test(e.key)) {
        if (value.length < length) {
          onChange(value + e.key);
          flashKey(e.key);
        }
        e.preventDefault();
      } else if (e.key === "Backspace") {
        onChange(value.slice(0, -1));
        if (value.length > 0) flashKey("del");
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

  const { play } = useSound();
  const press = (digit: string) => {
    if (value.length < length) {
      play("key");
      onChange(value + digit);
      flashKey(digit);
    }
  };

  const keyClass = (key: string, ...extra: string[]) =>
    [styles.key, ...extra, flash?.key === key ? (flash.n % 2 ? styles.flashA : styles.flashB) : ""].filter(Boolean).join(" ");

  return (
    <div className={styles.pad} role="group" aria-label="Number keypad">
      {DIGITS.map((d) => (
        <button key={d} type="button" className={keyClass(d)} onClick={() => press(d)} disabled={complete}>
          {d}
        </button>
      ))}
      <button
        type="button"
        className={keyClass("del", styles.delete)}
        onClick={() => {
          play("back");
          onChange(value.slice(0, -1));
          flashKey("del");
        }}
        disabled={value.length === 0}
        aria-label="Delete last number"
      >
        <Icon name="backspace" size={36} />
      </button>
      <button type="button" className={keyClass("0")} onClick={() => press("0")} disabled={complete}>
        0
      </button>
      <button
        type="button"
        className={[
          styles.key,
          styles.ok,
          complete ? styles.ready : styles.off,
          nudges === 0 ? "" : nudges % 2 ? styles.nudgeA : styles.nudgeB,
        ].join(" ")}
        onClick={() => {
          play(complete ? "press" : "nope");
          if (complete) onSubmit();
          else setNudges((n) => n + 1);
        }}
        aria-disabled={!complete || undefined}
        aria-label="Room code done"
      >
        <Icon name="check" size={40} />
      </button>
    </div>
  );
}
