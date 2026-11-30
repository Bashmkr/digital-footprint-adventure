"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { DigiBadge } from "@/components/game/DigiBadge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import styles from "./TeacherLoginScreen.module.css";

/** Teacher password page. Students who open /teacher land here and cannot go further. */
export function TeacherLoginScreen() {
  const params = useSearchParams();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const next = (() => {
    const n = params.get("next") ?? "/teacher";
    return n.startsWith("/teacher") ? n : "/teacher";
  })();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/teacher-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.assign(next);
        return;
      }
      const body = await res.json().catch(() => ({}));
      setError(body?.error === "not-set-up" ? "Teacher sign in is not set up on this website yet." : "That password is not right. Please try again.");
    } catch {
      setError("Could not connect. Please try again.");
    }
    setBusy(false);
  };

  return (
    <main className={styles.page}>
      <form className={styles.card} onSubmit={submit}>
        <DigiBadge size={96} ring="#073D4B" />
        <h1 className={styles.title}>
          <Icon name="lock" size={30} />
          Teachers only
        </h1>
        <p className={styles.text}>Students: please go back and play the game.</p>
        <label className={styles.field}>
          Teacher password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoFocus
          />
        </label>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <div className={styles.actions}>
          <Button variant="secondary" icon="home" href="/" sound="back">
            Back to the game
          </Button>
          <Button type="submit" icon="login" iconPosition="end" disabled={!password || busy}>
            {busy ? "Checking..." : "Sign in"}
          </Button>
        </div>
      </form>
    </main>
  );
}
