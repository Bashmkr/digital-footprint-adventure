"use client";

import { useState } from "react";
import { Sparkle } from "@/components/game/Sparkle";
import { Icon } from "@/components/ui/Icon";
import type { DigiLineId } from "@/lib/digiLines";
import type { ChallengeMission } from "@/lib/missions/types";
import { useSound } from "@/lib/sound";
import styles from "./ChallengeQuiz.module.css";

type ChallengeQuizProps = {
  activity: ChallengeMission;
  onSay: (line: DigiLineId) => void;
  /** Called after each right answer with how many are right so far. */
  onProgress?: (right: number) => void;
  onDone: () => void;
};

const LETTERS = ["A", "B", "C", "D"];

/**
 * Final challenge: one question at a time with three leaf answers. Each right
 * answer lights one of the magic lights (and the world comes back to life a
 * little more). A wrong leaf wilts, says why, and the child picks again.
 */
export function ChallengeQuiz({ activity, onSay, onProgress, onDone }: ChallengeQuizProps) {
  const { play } = useSound();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [right, setRight] = useState<number | null>(null);
  const total = activity.questions.length;
  const finished = at >= total;
  const q = activity.questions[Math.min(at, total - 1)];
  const lights = right !== null ? at + 1 : at;

  const answer = (i: number) => {
    if (finished || right !== null || wrong.includes(i)) return;
    if (q.options[i].correct) {
      play("correct");
      onSay(q.rightLine);
      setRight(i);
      onProgress?.(at + 1);
      setTimeout(() => {
        setRight(null);
        setWrong([]);
        const next = at + 1;
        setAt(next);
        if (next >= total) onDone();
      }, 1600);
    } else {
      play("oops");
      onSay(q.wrongLine);
      setWrong((w) => [...w, i]);
    }
  };

  return (
    <div className={styles.wrap}>
      <section className={styles.card} aria-live="polite">
        <div className={styles.top}>
          <p className={styles.kicker}>{finished ? activity.doneText : `Question ${at + 1} of ${total}`}</p>
          <ol className={styles.lights} aria-label={`${activity.lightsLabel ?? "Magic lights"}: ${lights} of ${total}`}>
            {Array.from({ length: total }, (_, i) => (
              <li key={i} className={[styles.light, i < lights ? styles.lightOn : ""].join(" ")}>
                {i < lights && <Sparkle size={26} color="#FFFFFF" />}
              </li>
            ))}
          </ol>
        </div>
        {!finished && (
          <div key={q.id} className={styles.body}>
            <h2 className={styles.question}>{q.question}</h2>
            <ul className={styles.leaves}>
              {q.options.map((o, i) => {
                const isWrong = wrong.includes(i);
                const isRight = right === i;
                return (
                  <li key={o.label}>
                    <button
                      type="button"
                      className={[styles.leaf, isWrong ? styles.wilt : "", isRight ? styles.glow : ""].join(" ")}
                      onClick={() => answer(i)}
                      aria-disabled={isWrong || right !== null}
                      data-answer={o.correct ? "right" : "wrong"}
                    >
                      <span className={styles.letter} aria-hidden="true">
                        {isRight ? <Icon name="check" size={28} /> : LETTERS[i]}
                      </span>
                      <span className={styles.text}>{o.label}</span>
                      {isWrong && <span className={styles.again}>Try again</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
