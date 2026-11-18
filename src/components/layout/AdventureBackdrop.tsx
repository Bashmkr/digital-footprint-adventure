import { WORLDS } from "@/lib/assets";
import styles from "./AdventureBackdrop.module.css";

/** Footprints along a gentle path (the game's theme), placed once, never animated. */
const STEPS: { x: number; y: number; r: number; left: boolean }[] = [
  { x: 4, y: 92, r: 62, left: true },
  { x: 9, y: 87, r: 58, left: false },
  { x: 15, y: 90, r: 66, left: true },
  { x: 21, y: 85, r: 70, left: false },
  { x: 76, y: 88, r: 110, left: true },
  { x: 82, y: 92, r: 104, left: false },
  { x: 88, y: 87, r: 112, left: true },
  { x: 94, y: 91, r: 108, left: false },
];

function Footprint({ x, y, r, left }: (typeof STEPS)[number]) {
  return (
    <g transform={`translate(${x * 10} ${y * 6}) rotate(${r}) scale(${left ? 1 : -1} 1)`}>
      <ellipse cx="0" cy="4" rx="5.5" ry="9" />
      <circle cx="-4" cy="-8.5" r="2.2" />
      <circle cx="0" cy="-10" r="2.4" />
      <circle cx="4" cy="-8.5" r="2.2" />
    </g>
  );
}

/**
 * Shared environment behind the student screens: the approved Footprint
 * Forest artwork, softly blurred and tinted to dusk teal so the UI and
 * characters read clearly, a light paper grain and a faint footprint trail.
 * Nothing moves.
 */
export type BackdropScene = { src: string; srcSet: string; position?: string };

type AdventureBackdropProps = {
  /** Artwork to show (default: Footprint Forest). */
  scene?: BackdropScene;
  /**
   * "dusk": blurred and tinted, for screens with lots of UI (default).
   * "clear": the world in full colour, for World Introduction screens.
   */
  variant?: "dusk" | "clear";
  /** CSS filter on the artwork (clear scenes only); changes fade in slowly. */
  filter?: string;
};

export function AdventureBackdrop({ scene, variant = "dusk", filter }: AdventureBackdropProps) {
  const forest = WORLDS[0];
  const art = scene ?? { src: forest.medium, srcSet: `${forest.thumb} 640w, ${forest.medium} 1366w`, position: "50% 70%" };
  const clear = variant === "clear";
  return (
    <div className={[styles.backdrop, clear ? styles.clear : ""].join(" ")} aria-hidden="true">
      <img
        className={styles.scene}
        src={art.src}
        srcSet={art.srcSet}
        sizes={clear ? "100vw" : "60vw"}
        alt=""
        style={{ objectPosition: art.position ?? "50% 50%", ...(clear && filter ? { filter } : {}) }}
      />
      <div className={styles.tint} />
      {!clear && !scene && (
        <svg className={styles.trail} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
          {STEPS.map((s, i) => (
            <Footprint key={i} {...s} />
          ))}
        </svg>
      )}
      <div className={styles.grain} />
    </div>
  );
}
