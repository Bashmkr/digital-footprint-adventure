"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { DigiLineId } from "@/lib/digiLines";
import type { SortBin, SortMission } from "@/lib/missions/types";
import { useSound } from "@/lib/sound";
import styles from "./SortDeck.module.css";

type SortDeckProps = {
  activity: SortMission;
  onSay: (line: DigiLineId) => void;
  onDone: () => void;
};

/** How far a press must move before it counts as a drag, not a tap (px). */
const DRAG_START = 8;

/**
 * Drag and drop sorting: one big card at a time, two labelled baskets.
 * Works with a mouse, a finger or a pen (pointer events). Tapping a basket
 * also sorts the current card, so it works without dragging and with a keyboard.
 * A wrong basket sends the card back with a hint; nothing is lost.
 */
export function SortDeck({ activity, onSay, onDone }: SortDeckProps) {
  const { play } = useSound();
  const [index, setIndex] = useState(0);
  const [sorted, setSorted] = useState<Record<string, string[]>>({});
  const [over, setOver] = useState<string | null>(null);
  const [lifted, setLifted] = useState(false);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [miss, setMiss] = useState<{ bin: string; n: number } | null>(null);
  const card = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const current = activity.cards[index];
  const done = index >= activity.cards.length;

  const moveCard = (dx: number, dy: number, animate: boolean) => {
    const el = card.current;
    if (!el) return;
    el.style.transition = animate ? "transform 260ms cubic-bezier(.3,1.4,.6,1)" : "none";
    el.style.transform = dx || dy ? `translate(${dx}px, ${dy}px) rotate(${Math.max(-8, Math.min(8, dx / 30))}deg) scale(1.04)` : "";
  };

  const binAt = (x: number, y: number) => {
    for (const el of document.elementsFromPoint(x, y)) {
      const id = (el as HTMLElement).closest?.("[data-bin]")?.getAttribute("data-bin");
      if (id) return id;
    }
    return null;
  };

  const choose = (binId: string) => {
    if (done || leaving) return;
    const bin = activity.bins.find((b) => b.id === binId)!;
    setOver(null);
    setLifted(false);
    if (current.bin === binId) {
      play("drop");
      onSay(current.line);
      setLeaving(binId);
      setSorted((s) => ({ ...s, [binId]: [...(s[binId] ?? []), current.id] }));
      setTimeout(() => {
        setLeaving(null);
        moveCard(0, 0, false);
        const next = index + 1;
        setIndex(next);
        if (next >= activity.cards.length) setTimeout(onDone, 1200);
      }, 450);
    } else {
      play("oops");
      onSay(bin.wrongLine);
      moveCard(0, 0, true);
      setMiss((m) => ({ bin: binId, n: (m?.n ?? 0) + 1 }));
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (done || leaving) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_START) return;
    if (!d.moved) {
      d.moved = true;
      setLifted(true);
      play("pickup");
    }
    moveCard(dx, dy, false);
    const b = binAt(e.clientX, e.clientY);
    setOver((o) => (o === b ? o : b));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      // A tap: lift the card and point at the baskets.
      setLifted((l) => !l);
      play("pickup");
      return;
    }
    const b = binAt(e.clientX, e.clientY);
    if (b) choose(b);
    else {
      setLifted(false);
      setOver(null);
      moveCard(0, 0, true);
    }
  };

  const bin = (b: SortBin) => (
    <button
      key={b.id}
      type="button"
      data-bin={b.id}
      className={[
        styles.bin,
        over === b.id ? styles.over : "",
        lifted && !over ? styles.inviting : "",
        miss?.bin === b.id ? (miss.n % 2 ? styles.missA : styles.missB) : "",
        leaving === b.id ? styles.catch : "",
      ].join(" ")}
      style={{ ["--bin" as string]: b.color }}
      onClick={() => choose(b.id)}
      aria-label={`${b.title}: ${b.hint}. Put the card here.`}
    >
      <span className={styles.binHead}>
        <span className={styles.binIcon} aria-hidden="true">
          <Icon name={b.icon} size={40} />
        </span>
        <span className={styles.binTitle}>{b.title}</span>
      </span>
      <span className={styles.binHint}>{b.hint}</span>
      <span className={styles.basket} aria-hidden="true">
        {(sorted[b.id] ?? []).map((id) => {
          const c = activity.cards.find((x) => x.id === id)!;
          return (
            <span key={id} className={styles.chip} title={c.text}>
              <Icon name={c.icon} size={30} />
            </span>
          );
        })}
      </span>
      <span className="visually-hidden">{(sorted[b.id] ?? []).length} cards</span>
    </button>
  );

  return (
    <div className={styles.board}>
      {bin(activity.bins[0])}
      <div className={styles.deck}>
        {!done ? (
          <>
            <p className={styles.counter}>
              Card {index + 1} of {activity.cards.length}
            </p>
            <div className={styles.pile}>
              {index < activity.cards.length - 1 && <span className={styles.under} aria-hidden="true" />}
              <button
                key={current.id}
                ref={card}
                type="button"
                className={[styles.card, lifted ? styles.lifted : "", leaving ? (leaving === activity.bins[0].id ? styles.toLeft : styles.toRight) : ""].join(" ")}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") choose(activity.bins[0].id);
                  if (e.key === "ArrowRight") choose(activity.bins[1].id);
                }}
                aria-label={`${current.text}. Drag to a basket, or tap a basket.`}
                data-card={current.id}
                data-answer={current.bin}
              >
                <span className={styles.cardIcon} aria-hidden="true">
                  {current.image ? <img src={current.image} alt="" /> : <Icon name={current.icon} size={64} />}
                </span>
                <span className={styles.cardText}>{current.text}</span>
              </button>
            </div>
            <p className={styles.help}>{lifted ? "Now tap a basket." : "Drag the card to a basket."}</p>
          </>
        ) : (
          <p className={styles.allDone}>All sorted!</p>
        )}
      </div>
      {bin(activity.bins[1])}
    </div>
  );
}
