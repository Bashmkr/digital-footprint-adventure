"use client";

import { useEffect, useRef } from "react";
import styles from "./Dialog.module.css";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Optional picture over the top edge (e.g. Digi's headshot). */
  badge?: React.ReactNode;
  children?: React.ReactNode;
  actions: React.ReactNode;
};

/**
 * Pop-up dialog (design system §7.12) built on the native <dialog>, so focus,
 * Escape and the backdrop are handled by the browser.
 */
export function Dialog({ open, onClose, title, badge, children, actions }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // tap on the dark backdrop
      }}
      aria-labelledby="dialog-title"
    >
      <div className={styles.panel}>
        {badge && <div className={styles.badge}>{badge}</div>}
        <h2 id="dialog-title" className={styles.title}>
          {title}
        </h2>
        {children}
        <div className={styles.actions}>{actions}</div>
      </div>
    </dialog>
  );
}
