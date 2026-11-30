"use client";

import { useEffect, useRef, useState } from "react";
import { DigiPortal } from "@/components/characters/DigiPortal";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { StarCounter } from "@/components/game/StarCounter";
import { AdventureBackdrop } from "@/components/layout/AdventureBackdrop";
import { GameHeader } from "@/components/layout/GameHeader";
import { Wordmark } from "@/components/layout/Wordmark";
import { WorldStrip } from "@/components/layout/WorldStrip";
import { Button } from "@/components/ui/Button";
import { LIVE_ENABLED } from "@/lib/live";
import { TEACHER_FLAG } from "@/lib/teacherAuth";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { DIGI_LINES, type DigiLineId } from "@/lib/digiLines";
import { useSound } from "@/lib/sound";
import styles from "./WelcomeScreen.module.css";

/** How long Digi's "locked world" hint stays before the welcome line returns. */
const HINT_MS = 4000;

/** Student welcome screen: immersive adventure landing. */
export function WelcomeScreen() {
  const { say, play } = useSound();
  const [line, setLine] = useState<DigiLineId>("welcome");
  const [hintKey, setHintKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The Teacher button shows only on a device where the teacher has signed in.
  const [isTeacher, setIsTeacher] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsTeacher(document.cookie.split("; ").includes(`${TEACHER_FLAG}=1`));
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const showLockedHint = () => {
    play("locked");
    if (timer.current) clearTimeout(timer.current);
    setLine("lockedWorld");
    setHintKey((k) => k + 1);
    say("lockedWorld");
    timer.current = setTimeout(() => setLine("welcome"), HINT_MS);
  };

  return (
    <div className={styles.page}>
      <AdventureBackdrop />

      <header className={styles.header}>
        <GameHeader
          end={
            <>
              {LIVE_ENABLED && isTeacher && (
                <Button variant="secondary" icon="school" href="/teacher">
                  Teacher
                </Button>
              )}
              <StarCounter found={0} total={4} />
              <SoundToggle />
            </>
          }
        />
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-label="Welcome">
          <div className={styles.copy}>
            <div className={styles.titleBlock}>
              <p className={styles.welcome}>Welcome to</p>
              <Wordmark />
            </div>
            <SpeechBubble
              key={line === "lockedWorld" ? `hint${hintKey}` : "welcome"}
              line={line}
              tail="right"
              speaker="Digi"
              className={styles.bubble}
            />
            <Button href="/join" size="xl" icon="rocket" className={styles.cta}>
              Join Adventure
            </Button>
          </div>
          <DigiPortal className={styles.stage} mood={DIGI_LINES[line].mood} />
        </section>

        <WorldStrip onLockedTap={showLockedHint} />
      </main>
    </div>
  );
}
