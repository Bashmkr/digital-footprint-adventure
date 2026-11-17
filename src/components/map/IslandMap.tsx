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
import { WORLD_CONTENT } from "@/lib/worldContent";
import styles from "./IslandMap.module.css";

type IslandMapProps = {
  stateOf: (id: WorldId) => WorldState;
  /** Island Digi stands next to (the current one, or the last one when all are done). */
  digiAt: WorldId;
  /** Island that should be highlighted as "play next" (none when all are done). */
  current: WorldId | null;
  /** Island that was just finished (its star pops in once). */
  celebrate?: WorldId | null;
  line: DigiLineId;
  mood: DigiMood;
  onIsland: (id: WorldId, state: WorldState) => void;
  onDigiTap: (count: number) => void;
};

const pct = (n: number) => `${n}%`;

/** Places a full-map overlay (Digi, badges, labels) at a point on the artwork. */
const at = (p: { x: number; y: number }) => ({ left: pct(p.x), top: pct(p.y) });

/**
 * The interactive island map. The picture (MAP_ART) is shown as-is; everything
 * the child interacts with is a separate layer placed in percentages of the
 * picture, inside a box with the picture's exact aspect ratio, so it stays on
 * the right island at every screen size.
 */
export function IslandMap({
  stateOf,
  digiAt,
  current,
  celebrate,
  line,
  mood,
  onIsland,
  onDigiTap,
}: IslandMapProps) {
  const art = MAP_ART;
  const digiIsland =
    art.islands.find((i) => i.world === digiAt) ?? art.islands[0];
  const finishedCrossings = art.islands
    .slice(0, -1)
    .map((i) => stateOf(i.world) === "completed");
  const viewport = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ width: 0, top: 0 });

  // Fit the picture inside the free space ("contain"), keeping its aspect ratio.
  // On portrait screens the map sits near the top with Digi's dialogue under it.
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ratio = art.width / art.height;
    const portrait = window.matchMedia("(orientation: portrait), (max-width: 899px)");
    const FRAME = 6; // 3px outline on each side
    const EDGE = 6; // solid edge under the board
    const DIALOGUE = 210; // room for the dialogue under the map (portrait)
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      const reserve = portrait.matches ? DIALOGUE : 0;
      const w = Math.floor(Math.min(width - FRAME, (height - FRAME - EDGE - reserve) * ratio));
      const h = w / ratio + FRAME;
      const top = portrait.matches ? Math.max(0, (height - h - reserve) / 2) : (height - h - EDGE) / 2;
      setFit({ width: Math.max(0, w), top: Math.max(0, Math.round(top)) });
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

  return (
    <div className={styles.viewport} ref={viewport}>
      <div
        className={styles.stage}
        style={{
          aspectRatio: `${art.width} / ${art.height}`,
          width: fit.width,
          top: fit.top,
          visibility: fit.width ? "visible" : "hidden",
        }}
      >
        <img
          className={styles.art}
          src={art.src}
          srcSet={art.srcSet}
          sizes="(orientation: portrait) 100vw, 90vw"
          alt={art.alt}
          draggable={false}
        />

        {/* Everything interactive lives in this layer, the exact size of the picture */}
        <div className={styles.layer}>
          {/* Ocean glints: tiny twinkles on open water */}
          <div className={styles.fx} aria-hidden="true">
            {art.glints.map((g, i) => (
              <span
                key={i}
                className={styles.glint}
                style={{ ...at(g), animationDelay: `${(i * 1.3) % 6}s` }}
              />
            ))}
            {/* Finished crossings: the painted footprints light up, one step after another */}
            {art.trail.map((steps, seg) =>
              finishedCrossings[seg]
                ? steps.map((s, i) => (
                    <span
                      key={`${seg}-${i}`}
                      className={[
                        styles.step,
                        celebrate === art.islands[seg].world
                          ? styles.stepNew
                          : "",
                      ].join(" ")}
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
              isNew={celebrate === island.world}
              onTap={onIsland}
            />
          ))}

          <div className={styles.digi} style={at(digiIsland.digi)}>
            <TappableDigi
              mood={mood}
              onReact={onDigiTap}
              enter
              className={styles.digiButton}
              sizes="15vw"
            />
          </div>

          <SpeechBubble
            line={line}
            tail={digiIsland.bubble.tail}
            speaker="Digi"
            className={[styles.bubble, styles[digiIsland.bubble.anchor]].join(
              " ",
            )}
            style={bubbleStyle(digiIsland)}
          />
        </div>
      </div>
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
  onTap: (id: WorldId, state: WorldState) => void;
};

/**
 * One island: an island-shaped copy of the artwork (for the lift, the ring
 * light and the locked look) plus a tap area with the island's outline.
 */
function Island({ island, state, isCurrent, onTap }: IslandProps) {
  const { box } = island;
  const world = WORLDS.find((w) => w.id === island.world)!;
  const n = WORLD_CONTENT[island.world].number;
  const [nudge, setNudge] = useState(0);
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
        nudge ? (nudge % 2 ? styles.nudgeA : styles.nudgeB) : "",
      ].join(" ")}
      style={{
        left: pct(box.x),
        top: pct(box.y),
        width: pct(box.w),
        height: pct(box.h),
        ["--accent" as string]: world.accent,
      }}
      data-world={island.world}
      data-state={state}
    >
      <div className={styles.lift} aria-hidden="true">
        {isCurrent && (
          <div className={styles.ring}>
            <div
              className={styles.silhouette}
              style={{
                maskImage: copy.maskImage,
                WebkitMaskImage: copy.WebkitMaskImage,
              }}
            />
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
          if (state === "locked") setNudge((v) => v + 1);
          onTap(island.world, state);
        }}
      />
    </div>
  );
}

type IslandLabelsProps = IslandProps & { isNew: boolean };

function IslandLabels({
  island,
  state,
  isCurrent,
  isNew,
  onTap,
}: IslandLabelsProps) {
  const world = WORLDS.find((w) => w.id === island.world)!;
  const n = WORLD_CONTENT[island.world].number;
  return (
    <>
      {/* Lock, "play here" marker or finished star over the island (not a separate control) */}
      <div
        className={[styles.badge, isNew ? styles.badgeNew : ""].join(" ")}
        style={at(island.badge)}
        aria-hidden="true"
      >
        {state === "locked" && <LockBadge size={64} />}
        {state === "ready" && isCurrent && (
          <span className={styles.pin}>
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
          ["--ink" as string]:
            island.world === "privacy-castle" ? "#ffffff" : "#073d4b",
        }}
        onClick={() => onTap(island.world, state)}
        aria-hidden="true"
      >
        <span className={styles.number}>{n}</span>
        <span className={styles.name}>{world.name}</span>
        {state === "locked" ? (
          <span className={styles.plaqueIcon}>
            <LockBadge size={30} />
          </span>
        ) : (
          <span className={styles.plaqueIcon}>
            <CyberStar
              size={30}
              state={state === "completed" ? "found" : "empty"}
            />
          </span>
        )}
      </div>
    </>
  );
}
