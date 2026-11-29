"use client";

import { useState } from "react";
import { Footprint } from "@/components/game/Footprint";
import { MissionToken } from "@/components/game/MissionToken";
import { Icon } from "@/components/ui/Icon";
import type { DigiLineId } from "@/lib/digiLines";
import type { DiscoverMission } from "@/lib/missions/types";
import { useSound } from "@/lib/sound";
import styles from "./DiscoverGrid.module.css";

/** Tile colours, by position only (never a clue to the answer). */
const TINTS = ["var(--color-coral)", "var(--color-cyan)", "var(--color-purple)", "var(--color-bright-green)", "var(--color-warm-yellow)", "var(--color-deep-teal)"];

type DiscoverGridProps = {
  activity: DiscoverMission;
  onSay: (line: DigiLineId) => void;
  onDone: () => void;
};

/**
 * Click-to-discover: large picture tiles. A right tile turns over to show
 * glowing footprints; a wrong tile wobbles and gets a gentle tag. Nothing is
 * lost for a wrong tap, and the mission ends when every right tile is found.
 */
export function DiscoverGrid({ activity, onSay, onDone }: DiscoverGridProps) {
  const { play } = useSound();
  const [found, setFound] = useState<string[]>([]);
  const [tried, setTried] = useState<string[]>([]);
  const [wobble, setWobble] = useState<{ id: string; n: number } | null>(null);
  const goal = activity.items.filter((i) => i.correct).length;
  const finished = found.length === goal;
  const token = activity.token ?? "footprint";
  const foundTag = activity.foundTag ?? "Yes!";
  const cols = activity.items.length > 6 ? 4 : 3;
  // Many tiles or long labels: in portrait, tiles lay the picture beside the words.
  const dense = activity.items.length > 6 || activity.items.some((i) => i.label.length > 28);

  const tap = (id: string) => {
    if (finished || found.includes(id)) return;
    const item = activity.items.find((i) => i.id === id)!;
    onSay(item.line);
    if (item.correct) {
      play("footprint");
      const next = [...found, id];
      setFound(next);
      if (next.length === goal) setTimeout(onDone, 1400);
    } else {
      play("oops");
      setTried((t) => (t.includes(id) ? t : [...t, id]));
      setWobble((w) => ({ id, n: (w?.n ?? 0) + 1 }));
    }
  };

  return (
    <div className={styles.wrap}>
      <p className={styles.count} aria-live="polite">
        <span className={styles.slots} aria-hidden="true">
          {Array.from({ length: goal }, (_, i) => (
            <MissionToken key={i} kind={token} size={36} on={i < found.length} flip={i % 2 === 1} className={i < found.length ? styles.slotOn : undefined} />
          ))}
        </span>
        {activity.countLabel ?? "Footprints found"}: {found.length} of {goal}
      </p>
      <ul className={[styles.grid, dense ? styles.dense : ""].join(" ")} style={{ ["--cols" as string]: cols }}>
        {activity.items.map((item, i) => {
          const isFound = found.includes(item.id);
          const isTried = tried.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                className={[
                  styles.tile,
                  isFound ? styles.found : "",
                  isTried ? styles.tried : "",
                  wobble?.id === item.id ? (wobble.n % 2 ? styles.wobbleA : styles.wobbleB) : "",
                ].join(" ")}
                style={{ ["--tint" as string]: TINTS[i % TINTS.length] }}
                onClick={() => tap(item.id)}
                aria-label={`${item.label}${isFound ? `, ${foundTag.toLowerCase()}` : isTried ? `, ${activity.wrongTag.toLowerCase()}` : ""}`}
                data-item={item.id}
                data-answer={item.correct ? "right" : "wrong"}
                data-state={isFound ? "found" : isTried ? "tried" : "idle"}
              >
                <span className={styles.picture} aria-hidden="true">
                  {item.image ? <img src={item.image} alt="" /> : <Icon name={item.icon} size={76} />}
                  {isFound && (
                    <span className={styles.prints}>
                      {token === "footprint" ? (
                        <>
                          <Footprint size={40} />
                          <Footprint size={40} flip />
                        </>
                      ) : (
                        <MissionToken kind={token} size={44} on />
                      )}
                    </span>
                  )}
                </span>
                <span className={styles.label}>{item.label}</span>
                {isFound && <span className={[styles.tag, styles.tagOn].join(" ")}>{foundTag}</span>}
                {isTried && <span className={styles.tag}>{activity.wrongTag}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
