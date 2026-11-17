import { DigiPortal } from "@/components/characters/DigiPortal";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { AdventureBackdrop } from "@/components/layout/AdventureBackdrop";
import { GameHeader } from "@/components/layout/GameHeader";
import { Wordmark } from "@/components/layout/Wordmark";
import { WorldStrip } from "@/components/layout/WorldStrip";
import { Button } from "@/components/ui/Button";
import styles from "./WelcomeScreen.module.css";

const WELCOME_MESSAGE = "Hi, Cyber Explorer! Please help me find 4 Cyber Stars!";

/** Student welcome screen (Phase 1, screen 1): immersive adventure landing. */
export function WelcomeScreen() {
  return (
    <div className={styles.page}>
      <AdventureBackdrop />

      <header className={styles.header}>
        <GameHeader />
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-label="Welcome">
          <div className={styles.copy}>
            <div className={styles.titleBlock}>
              <p className={styles.welcome}>Welcome to</p>
              <Wordmark />
            </div>
            <SpeechBubble text={WELCOME_MESSAGE} tail="right" speaker="Digi" className={styles.bubble} />
            <Button href="/join" size="xl" icon="rocket" className={styles.cta}>
              Join Adventure
            </Button>
          </div>
          <DigiPortal className={styles.stage} />
        </section>

        <WorldStrip />
      </main>
    </div>
  );
}
