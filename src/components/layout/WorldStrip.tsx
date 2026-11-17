"use client";

import Link from "next/link";
import { CyberStar } from "@/components/game/CyberStar";
import { LockBadge } from "@/components/game/LockBadge";
import { WORLDS, type World } from "@/lib/assets";
import styles from "./WorldStrip.module.css";

export type WorldState = "ready" | "locked" | "completed";

/**
 * Phase 1 states: World 1 is ready, Worlds 2–4 are locked. "completed" is
 * styled (found star + check) but only used once stars are saved (backend phase).
 */
const DEFAULT_STATES: readonly WorldState[] = ["ready", "locked", "locked", "locked"];

const STATE_WORD: Record<WorldState, string> = {
  ready: "ready to start",
  locked: "locked",
  completed: "completed, star found",
};

type WorldStripProps = {
  states?: readonly WorldState[];
  /** Tapping a locked world: the landing page shows Digi's hint. */
  onLockedTap?: () => void;
};

function CardBody({ world, index, state }: { world: World; index: number; state: WorldState }) {
  return (
    <>
      {state === "ready" && (
        <span className={styles.startTag} aria-hidden="true">
          Start here
        </span>
      )}
      <span className={styles.frame}>
        <img
          src={world.thumb}
          srcSet={`${world.thumb} 640w, ${world.medium} 1366w`}
          sizes="(max-width: 899px) 48vw, 25vw"
          alt=""
          width={640}
          height={357}
          className={styles.art}
          style={{ objectPosition: world.focus }}
          loading="eager"
        />
        <span className={styles.shade} aria-hidden="true" />
        {state === "locked" && (
          <span className={styles.lock} aria-hidden="true">
            <LockBadge size={52} />
          </span>
        )}
      </span>
      <span className={styles.plaque} aria-hidden="true">
        <span className={styles.number}>{index + 1}</span>
        <span className={styles.name}>{world.name}</span>
        {state !== "locked" && (
          <span className={styles.star}>
            <CyberStar size={26} state={state === "completed" ? "found" : "empty"} />
            {state === "completed" && <span className={styles.check}>✓</span>}
          </span>
        )}
      </span>
    </>
  );
}

/** The four adventure worlds as doorway portals with ready / locked / completed states. */
export function WorldStrip({ states = DEFAULT_STATES, onLockedTap }: WorldStripProps) {
  return (
    <ol className={styles.strip} aria-label="The four worlds of the adventure">
      {WORLDS.map((world, index) => {
        const state = states[index] ?? "locked";
        const label = `World ${index + 1}: ${world.name}, ${STATE_WORD[state]}`;
        const cls = [styles.card, styles[state]].join(" ");
        const style = { ["--accent" as string]: world.accent };
        return (
          <li key={world.id} className={styles.item} data-state={state}>
            {state === "ready" ? (
              <Link href="/join" className={cls} style={style} aria-label={label}>
                <CardBody world={world} index={index} state={state} />
              </Link>
            ) : (
              <button type="button" className={cls} style={style} aria-label={label} onClick={state === "locked" ? onLockedTap : undefined}>
                <CardBody world={world} index={index} state={state} />
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}
