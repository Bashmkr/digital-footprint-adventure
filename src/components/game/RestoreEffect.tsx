import type { RestoreKind } from "@/lib/missions/types";
import { Icon } from "@/components/ui/Icon";
import { Footprint } from "./Footprint";
import { Sparkle } from "./Sparkle";
import styles from "./RestoreEffect.module.css";

/** Fixed sparkle spots (percent of the screen), so server and client render the same. */
const SPOTS = [
  [12, 22], [86, 18], [24, 64], [74, 58], [50, 12], [6, 46], [94, 44], [38, 30], [62, 34], [18, 86], [82, 84], [50, 78],
] as const;

const COLORS: Record<RestoreKind, [string, string]> = {
  forest: ["#02D576", "#FECC56"],
  castle: ["#844FC7", "#00CEFA"],
  mountain: ["#FECC56", "#FFFFFF"],
  island: ["#00CEFA", "#FECC56"],
};

type RestoreEffectProps = {
  kind: RestoreKind;
  /** 0 to 1 while the final challenge is answered: a few sparkles appear. */
  level: number;
  /** True once the world is restored: the full celebration plays. */
  restored: boolean;
};

/**
 * The world comes back to life over its artwork (decorative, behind the cards):
 * light rays, sparkles and the world's own magic: footprints returning to the
 * forest, shields rising over the castle, the mountain lock opening, the city
 * lights switching on. Uses brand colours only; reduced motion keeps it still.
 */
export function RestoreEffect({ kind, level, restored }: RestoreEffectProps) {
  const [a, b] = COLORS[kind];
  const sparkles = restored ? SPOTS.length : Math.round(level * 5);
  return (
    <div className={[styles.layer, restored ? styles.on : ""].join(" ")} aria-hidden="true">
      {restored && (
        <svg className={styles.rays} viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M0 0 L-9 -140 L9 -140 Z" fill="#FFFFFF" opacity={i % 2 ? 0.1 : 0.16} transform={`rotate(${i * 30})`} />
          ))}
        </svg>
      )}

      {SPOTS.slice(0, sparkles).map(([x, y], i) => (
        <Sparkle
          key={i}
          size={i % 3 === 0 ? 34 : 22}
          color={i % 2 ? a : b}
          className={styles.sparkle}
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 6) * 0.35}s` }}
        />
      ))}

      {restored && kind === "forest" && (
        <div className={styles.trail}>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={styles.print} style={{ left: `${8 + i * 13}%`, bottom: `${6 + (i % 2) * 5}%`, animationDelay: `${0.3 + i * 0.28}s` }}>
              <Footprint size={46} flip={i % 2 === 1} />
            </span>
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={styles.leaf} style={{ left: `${5 + i * 10}%`, animationDelay: `${(i % 5) * 0.7}s`, background: i % 2 ? a : "#7BE07A" }} />
          ))}
        </div>
      )}

      {restored && kind === "castle" && (
        <div className={styles.row}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={styles.shield} style={{ animationDelay: `${0.2 + i * 0.35}s` }}>
              <svg viewBox="0 0 100 110" width="100%" height="100%">
                <path d="M50 5 88 18c3 1 5 4 5 7v25c0 27-18 46-41 55a5 5 0 0 1-4 0C25 96 7 77 7 50V25c0-3 2-6 5-7L50 5z" fill={i === 1 ? "#844FC7" : "#00CEFA"} stroke="#073D4B" strokeWidth="6" strokeLinejoin="round" />
                <g transform="translate(26 30) scale(0.05)" fill="#FFFFFF">
                  <path d="M225.09-67q-32.68 0-55.95-23.27-23.27-23.27-23.27-55.95v-423.82q0-32.91 23.27-56.35 23.27-23.44 55.95-23.44h58.69v-83.56q0-82.44 57.17-140.18 57.16-57.73 139.02-57.73 81.86 0 139.05 57.73 57.2 57.74 57.2 140.18v83.56h58.69q32.91 0 56.35 23.44 23.44 23.44 23.44 56.35v423.82q0 32.68-23.44 55.95Q767.82-67 734.91-67H225.09ZM363-649.83h234v-83.43q0-49.96-33.79-84.11-33.8-34.15-82.96-34.15t-83.21 34.15Q363-783.22 363-733.26v83.43Z" transform="translate(0 960)" />
                </g>
              </svg>
            </span>
          ))}
        </div>
      )}

      {restored && kind === "mountain" && (
        <div className={styles.row}>
          <span className={styles.lock}>
            <span className={styles.lockClosed}>
              <Icon name="lock" size={96} />
            </span>
            <span className={styles.lockOpen}>
              <Icon name="lockOpen" size={96} />
            </span>
          </span>
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={styles.snow} style={{ left: `${3 + i * 7}%`, animationDelay: `${(i % 7) * 0.5}s` }} />
          ))}
        </div>
      )}

      {restored && kind === "island" && (
        <div className={styles.city}>
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className={styles.light}
              style={{ left: `${10 + ((i * 37) % 80)}%`, top: `${14 + ((i * 23) % 40)}%`, animationDelay: `${0.15 * i}s`, background: i % 3 ? a : b }}
            >
              <Icon name="bolt" size={22} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
