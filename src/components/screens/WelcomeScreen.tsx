import { Digi } from "@/components/characters/Digi";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { Wordmark } from "@/components/layout/Wordmark";
import { WorldStrip } from "@/components/layout/WorldStrip";
import { Button } from "@/components/ui/Button";
import styles from "./WelcomeScreen.module.css";

const WELCOME_MESSAGE = "Hi, Cyber Explorer! Please help me find 4 Cyber Stars!";

/** Student welcome screen (Phase 1, screen 1). */
export function WelcomeScreen() {
  return (
    <ScreenShell className={styles.screen}>
      <div className={styles.hero}>
        <Digi className={styles.digi} priority greet sizes="(max-width: 900px) 45vw, 30vw" />

        <div className={styles.content}>
          <Wordmark />
          <SpeechBubble text={WELCOME_MESSAGE} className={styles.bubble} />
          <Button href="/join" size="lg" icon="rocket" className={styles.cta}>
            Join Adventure
          </Button>
        </div>
      </div>

      <WorldStrip />
    </ScreenShell>
  );
}
