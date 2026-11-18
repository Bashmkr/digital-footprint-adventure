"use client";

import { useEffect, useRef, useState } from "react";
import { TappableDigi } from "@/components/characters/DigiReactions";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { CyberStar } from "@/components/game/CyberStar";
import { LockBadge } from "@/components/game/LockBadge";
import { WORLDS, type WorldId } from "@/lib/assets";
import type { DigiLineId, DigiMood } from "@/lib/digiLines";
import { MAP_ART, type IslandArt } from "@/lib/mapArt";
import type { WorldState } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { WORLD_CONTENT } from "@/lib/worldContent";
import styles from "./IslandMap.module.css";

type IslandMapProps = {
  stateOf: (id: WorldId) => WorldState;
  /** Island Digi stands next to (the current one, or the last one when all are done). */
  digiAt: WorldId;
  /** Island that should be highlighted as "play next" (none when all are done). */
  current: WorldId | null;
  /** Island whose star pops in (just finished). */
  celebrate?: WorldId | null;
  /** Island that is opening right now (its lock pops off, colour fades in). */
  unlocking?: WorldId | null;
  line: DigiLineId;
  mood: DigiMood;
  onIsland: (id: WorldId, state: WorldState) => void;
  onDigiTap: (count: number) => void;
};

const pct = (n: number) => `${n}%`;

/** Places a full-map overlay (Digi, badges, labels) at a point on the artwork. */
const at = (p: { x: number; y: number }) => ({ left: pct(p.x), top: pct(p.y) });

/** Portrait iPads: the map fills the height and the child swipes sideways. */
const PORTRAIT = "(orientation: portrait), (max-width: 899px)";
/** Room kept for Digi's dialogue under the map on portrait screens (px). */
const DIALOGUE = 170;

type Fit = { width: number; top: number; pan: boolean };

/**
 * The interactive island map. The picture (MAP_ART) is shown as-is; everything
 * the child interacts with is a separate layer placed in percentages of the
 * picture, inside a box with the picture's exact aspect ratio, so it stays on
 * the right island at every screen size.
 *
 * Landscape: the whole picture fits the screen ("contain") and the header floats
 * over the sky. Portrait: the picture fills the height and pans sideways,
 * starting on Digi's island.
 */
export function IslandMap({ stateOf, digiAt, current, celebrate, unlocking, line, mood, onIsland, onDigiTap }: IslandMapProps) {
  const art = MAP_ART;
  const digiIsland = art.islands.find((i) => i.world === digiAt) ?? art.islands[0];
  const finishedCrossings = art.islands.slice(0, -1).map((i) => stateOf(i.world) === "completed");
  const viewport = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<Fit>({ width: 0, top: 0, pan: false });

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ratio = art.width / art.height;
    const portrait = window.matchMedia(PORTRAIT);
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (portrait.matches) {
        // Below the floating header, above the dialogue
        const header = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
        const top = Math.round(header + 12);
        const h = Math.max(0, height - top - DIALOGUE);
        const w = Math.floor(Math.max(width, Math.min(h * ratio, width * 2)));
        setFit({ width: w, top: Math.max(top, Math.round(top + (h - w / ratio) / 2)), pan: w > width + 1 });
      } else {
        const w = Math.floor(Math.min(width, height * ratio));
        setFit({ width: w, top: Math.round((height - w / ratio) / 2), pan: false });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    portrait.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      portrait.removeEventListener("change", measure);
    };
  }, [art.width, art.height]);

  // When the map pans, keep Digi's island in view (smoothly after an unlock).
  const firstScroll = useRef(true);
  useEffect(() => {
    const sc = scroller.current;
    if (!sc || !fit.pan) return;
    const cx = (digiIsland.box.x + digiIsland.box.w / 2) / 100;
    const left = Math.max(0, Math.min(fit.width * cx - sc.clientWidth / 2, fit.width - sc.clientWidth));
    sc.scrollTo({ left, behavior: firstScroll.current ? "auto" : "smooth" });
    firstScroll.current = false;
  }, [fit.pan, fit.width, digiIsland]);

  const bubble = (inside: boolean) => (
    <SpeechBubble
      line={line}
      tail={inside ? digiIsland.bubble.tail : "none"}
      speaker="Digi"
      className={inside ? styles.bubble : styles.dock}
      style={inside ? bubbleStyle(digiIsland) : undefined}
    />
  );

  return (
    <div className={styles.viewport} ref={viewport}>
      <div className={[styles.scroller, fit.pan ? styles.pan : ""].join(" ")} ref={scroller}>
        <div
          className={styles.stage}
          style={{
            aspectRatio: `${art.width} / ${art.height}`,
            width: fit.width,
            top: fit.top,
            visibility: fit.width ? "visible" : "hidden",
          }}
        >
          <img className={styles.art} src={art.src} srcSet={art.srcSet} sizes={fit.pan ? "200vw" : "100vw"} alt={art.alt} draggable={false} />

          {/* Everything interactive lives in this layer, the exact size of the picture */}
          <div className={styles.layer}>
            {/* Ocean glints: tiny twinkles on open water */}
            <div className={styles.fx} aria-hidden="true">
              {art.glints.map((g, i) => (
                <span key={i} className={styles.glint} style={{ ...at(g), animationDelay: `${(i * 1.3) % 6}s` }} />
              ))}
              {/* Finished crossings: the painted footprints light up, one step after another */}
              {art.trail.map((steps, seg) =>
                finishedCrossings[seg]
                  ? steps.map((s, i) => (
                      <span
                        key={`${seg}-${i}`}
                        className={[styles.step, celebrate === art.islands[seg].world ? styles.stepNew : ""].join(" ")}
                        style={{ ...at(s), animationDelay: `${i * 0.25}s` }}
                      />
                    ))
                  : null,
              )}
            </div>

            {art.islands.map((island) => (
              <Island
                key={island.world}
                island={island}
                state={stateOf(island.world)}
                isCurrent={current === island.world}
                isUnlocking={unlocking === island.world}
                onTap={onIsland}
              />
            ))}

            {/* Labels, locks and stars: separate UI on top of the art */}
            {art.islands.map((island) => (
              <IslandLabels
                key={island.world}
                island={island}
                state={stateOf(island.world)}
                isCurrent={current === island.world}
                isUnlocking={unlocking === island.world}
                isNew={celebrate === island.world}
                onTap={onIsland}
              />
            ))}

            <div className={styles.digi} style={at(digiIsland.digi)}>
              <TappableDigi mood={mood} onReact={onDigiTap} enter className={styles.digiButton} sizes="15vw" />
            </div>

            {!fit.pan && bubble(true)}
          </div>
        </div>
      </div>
      {fit.pan && bubble(false)}
    </div>
  );
}

function bubbleStyle(island: IslandArt): React.CSSProperties {
  const { x, y, anchor } = island.bubble;
  if (anchor === "top-right") return { right: pct(100 - x), top: pct(y) };
  if (anchor === "bottom-left") return { left: pct(x), bottom: pct(100 - y) };
  return { left: pct(x), top: pct(y) };
}

type IslandProps = {
  island: IslandArt;
  state: WorldState;
  isCurrent: boolean;
  isUnlocking: boolean;
  onTap: (id: WorldId, state: WorldState) => void;
};

/**
 * One island: an island-shaped copy of the artwork (for the lift, the ring
 * light and the locked look) plus a tap area with the island's outline.
 */
function Island({ island, state, isCurrent, isUnlocking, onTap }: IslandProps) {
  const { box } = island;
  const world = WORLDS.find((w) => w.id === island.world)!;
  const n = WORLD_CONTENT[island.world].number;
  const [nudge, setNudge] = useState(0);
  const { play } = useSound();
  const label = `World ${n}: ${world.name}, ${state === "locked" ? "locked" : state === "completed" ? "finished" : "ready to play"}`;

  // The copy uses the same picture, sized and offset so it lines up exactly.
  const copy: React.CSSProperties = {
    backgroundImage: `url(${MAP_ART.src})`,
    backgroundSize: `${(100 / box.w) * 100}% ${(100 / box.h) * 100}%`,
    backgroundPosition: `${(box.x / (100 - box.w)) * 100}% ${(box.y / (100 - box.h)) * 100}%`,
    maskImage: `url(${island.mask})`,
    WebkitMaskImage: `url(${island.mask})`,
  };

  return (
    <div
      className={[
        styles.island,
        styles[state],
        isCurrent ? styles.current : "",
        isUnlocking ? styles.unlocking : "",
        nudge ? (nudge % 2 ? styles.nudgeA : styles.nudgeB) : "",
      ].join(" ")}
      style={{ left: pct(box.x), top: pct(box.y), width: pct(box.w), height: pct(box.h), ["--accent" as string]: world.accent }}
      data-world={island.world}
      data-state={state}
    >
      <div className={styles.lift} aria-hidden="true">
        {isCurrent && (
          <div className={styles.ring}>
            <div className={styles.silhouette} style={{ maskImage: copy.maskImage, WebkitMaskImage: copy.WebkitMaskImage }} />
          </div>
        )}
        <div className={styles.copy} style={copy} />
      </div>
      <button
        type="button"
        className={styles.hit}
        style={{ clipPath: `polygon(${island.hit})` }}
        aria-label={label}
        onClick={() => {
          if (state === "locked") {
            setNudge((v) => v + 1);
            play("locked");
          } else {
            play("press");
          }
          onTap(island.world, state);
        }}
      />
    </div>
  );
}

type IslandLabelsProps = IslandProps & { isNew: boolean };

function IslandLabels({ island, state, isCurrent, isUnlocking, isNew, onTap }: IslandLabelsProps) {
  const world = WORLDS.find((w) => w.id === island.world)!;
  const n = WORLD_CONTENT[island.world].number;
  const { play } = useSound();
  return (
    <>
      {/* Lock, "play here" marker or finished star over the island (not a separate control) */}
      <div className={[styles.badge, isNew ? styles.badgeNew : ""].join(" ")} style={at(island.badge)} aria-hidden="true">
        {state === "locked" && <LockBadge size={64} />}
        {isUnlocking && (
          <span className={styles.unlockLock}>
            <LockBadge size={64} />
          </span>
        )}
        {state === "ready" && isCurrent && (
          <span className={[styles.pin, isUnlocking ? styles.pinIn : ""].join(" ")}>
            <span className={styles.play} />
          </span>
        )}
        {state === "completed" && (
          <span className={styles.done}>
            <CyberStar size={64} state="found" />
          </span>
        )}
      </div>

      {/* Name plaque: tapping it does the same as tapping the island */}
      <div
        className={[
          styles.plaque,
          island.label.align === "right" ? styles.alignRight : island.label.align === "left" ? styles.alignLeft : "",
          styles[`plaque_${state}`],
          isCurrent ? styles.plaqueCurrent : "",
        ].join(" ")}
        style={{
          ...at(island.label),
          ["--accent" as string]: world.accent,
          ["--ink" as string]: island.world === "privacy-castle" ? "#ffffff" : "#073d4b",
        }}
        onClick={() => {
          play(state === "locked" ? "locked" : "press");
          onTap(island.world, state);
        }}
        aria-hidden="true"
      >
        <span className={styles.number}>{n}</span>
        <span className={styles.name}>{world.name}</span>
        <span className={styles.plaqueIcon}>
          {state === "locked" ? <LockBadge size={30} /> : <CyberStar size={30} state={state === "completed" ? "found" : "empty"} />}
        </span>
      </div>
    </>
  );
}
