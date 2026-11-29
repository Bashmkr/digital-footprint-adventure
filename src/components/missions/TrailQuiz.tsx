"use client";

import { useState } from "react";
import { DigiHeadshot } from "@/components/characters/DigiHeadshot";
import { CyberStar } from "@/components/game/CyberStar";
import { Footprint } from "@/components/game/Footprint";
import { Icon } from "@/components/ui/Icon";
import type { DigiLineId } from "@/lib/digiLines";
import type { TrailMission } from "@/lib/missions/types";
import { useSound } from "@/lib/sound";
import styles from "./TrailQuiz.module.css";

type TrailQuizProps = {
  activity: TrailMission;
  onSay: (line: DigiLineId) => void;
  onDone: () => void;
};

/** Start of the trail and one stone per checkpoint, zig-zagging along the strip (viewBox 1000×170). */
const pointsFor = (checkpoints: number) =>
  Array.from({ length: checkpoints + 1 }, (_, i) => ({
    x: Math.round(50 + (900 * i) / checkpoints),
    y: i === 0 ? 120 : i % 2 ? 52 : 122,
  }));

const segment = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const dx = (b.x - a.x) / 2;
  return `M${a.x} ${a.y} C${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
};

/**
 * Scenario choices along a forest path. Each checkpoint is a short situation
 * with big signpost answers; a right answer lights the next stretch of path and
 * Digi moves on. A wrong answer explains and lets the child choose again.
 */
export function TrailQuiz({ activity, onSay, onDone }: TrailQuizProps) {
  const { play } = useSound();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [right, setRight] = useState<number | null>(null);
  const total = activity.checkpoints.length;
  const q = activity.checkpoints[Math.min(at, total - 1)];
  const finished = at >= total;
  const points = pointsFor(total);

  const answer = (i: number) => {
    if (finished || right !== null || wrong.includes(i)) return;
    if (q.options[i].correct) {
      play("path");
      onSay(q.rightLine);
      setRight(i);
      setTimeout(() => {
        setRight(null);
        setWrong([]);
        const next = at + 1;
        setAt(next);
        if (next >= total) setTimeout(onDone, 1200);
      }, 1500);
    } else {
      play("oops");
      onSay(q.wrongLine);
      setWrong((w) => [...w, i]);
    }
  };

  const lit = right !== null ? at + 1 : at;
  const digiPoint = points[Math.min(lit, total)];

  return (
    <div className={styles.wrap}>
      <div className={styles.path} role="img" aria-label={`Path: ${Math.min(lit, total)} of ${total} checkpoints lit`}>
        <svg viewBox="0 0 1000 170" preserveAspectRatio="none" className={styles.svg} aria-hidden="true">
          {points.slice(1).map((p, i) => (
            <g key={i}>
              <path d={segment(points[i], p)} className={styles.road} />
              <path d={segment(points[i], p)} className={[styles.dots, i < lit ? styles.litDots : ""].join(" ")} pathLength={100} />
            </g>
          ))}
        </svg>
        {points.map((p, i) => (
          <span
            key={i}
            className={[styles.stone, i === 0 ? styles.start : "", i > 0 && i <= lit ? styles.stoneLit : "", i === lit + 1 && !finished ? styles.stoneNext : ""].join(" ")}
            style={{ left: `${p.x / 10}%`, top: `${(p.y / 170) * 100}%` }}
            aria-hidden="true"
          >
            {i === 0 ? <Footprint size={30} state="dark" /> : i === total ? <CyberStar size={34} state={i <= lit ? "found" : "empty"} /> : <span>{i}</span>}
          </span>
        ))}
        <span className={styles.token} style={{ left: `${digiPoint.x / 10}%`, top: `${(digiPoint.y / 170) * 100}%` }} aria-hidden="true">
          <DigiHeadshot size={52} />
        </span>
      </div>

      {!finished ? (
        <section key={q.id} className={styles.card} aria-live="polite">
          <p className={styles.kicker}>
            {activity.stepLabel ?? "Checkpoint"} {at + 1} of {total}
          </p>
          <div className={styles.scene}>
            {q.icon && (
              <span className={styles.pic} aria-hidden="true">
                <Icon name={q.icon} size={56} />
              </span>
            )}
            <h2 className={styles.question}>{q.question}</h2>
          </div>
          <div className={styles.signs}>
            {q.options.map((o, i) => {
              const isWrong = wrong.includes(i);
              const isRight = right === i;
              return (
                <button
                  key={o.label}
                  type="button"
                  className={[styles.sign, i % 2 ? styles.signRight : styles.signLeft, isWrong ? styles.signWrong : "", isRight ? styles.signOk : ""].join(" ")}
                  onClick={() => answer(i)}
                  aria-disabled={isWrong || right !== null}
                  data-answer={o.correct ? "right" : "wrong"}
                >
                  <span className={styles.signText}>{o.label}</span>
                  {isWrong && <span className={styles.again}>Try again</span>}
                  {isRight && (
                    <span className={styles.okMark} aria-hidden="true">
                      <Icon name="check" size={34} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <p className={styles.allLit}>{activity.doneText ?? "The trail is glowing!"}</p>
      )}
    </div>
  );
}
