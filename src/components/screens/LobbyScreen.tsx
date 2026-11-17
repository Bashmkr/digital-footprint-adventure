"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { CharacterImage } from "@/components/characters/CharacterImage";
import { Digi } from "@/components/characters/Digi";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { Wordmark } from "@/components/layout/Wordmark";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getAvatar } from "@/lib/assets";
import { usePlayer } from "@/lib/player";
import styles from "./LobbyScreen.module.css";

/**
 * Student lobby (Phase 1, screen 3) — visual only.
 * Shows the student's avatar and name while they wait. No realtime connection yet.
 */
export function LobbyScreen() {
  const router = useRouter();
  const { player, ready, leave } = usePlayer();
  const avatar = getAvatar(player?.avatarId);
  const leaving = useRef(false);

  // No join details in this tab: send the student to the join screen.
  useEffect(() => {
    if (ready && !leaving.current && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  if (!player || !avatar) {
    return <ScreenShell>{null}</ScreenShell>;
  }

  const digiMessage = `Great job, ${player.nickname}! Your teacher will start soon.`;

  return (
    <ScreenShell
      header={
        <>
          <Wordmark size="sm" as="p" />
          <div className={styles.headerRight}>
            <Button
              variant="secondary"
              icon="home"
              onClick={() => {
                leaving.current = true;
                router.push("/");
                leave();
              }}
            >
              Leave
            </Button>
            <PlayerBadge avatar={avatar} nickname={player.nickname} />
          </div>
        </>
      }
      className={styles.screen}
    >
      <div className={styles.layout}>
        <aside className={styles.guide}>
          <SpeechBubble text={digiMessage} tail="bottom" className={styles.bubble} />
          <Digi className={styles.digi} priority greet sizes="(max-width: 900px) 30vw, 22vw" />
        </aside>

        <section className={styles.card} aria-labelledby="lobby-title">
          <h1 id="lobby-title" className={styles.title}>
            You are in!
          </h1>

          <div className={styles.player}>
            <div className={styles.avatarPanel}>
              <CharacterImage image={avatar.image} alt={avatar.alt} className={styles.avatar} priority sizes="(max-width: 900px) 40vw, 20vw" />
            </div>
            <p className={styles.nickname}>{player.nickname}</p>
            <p className={styles.room}>
              Room <span className={styles.roomCode}>{player.roomCode}</span>
            </p>
          </div>

          <div className={styles.waiting} role="status" aria-live="polite">
            <Icon name="hourglass" size={36} className={styles.hourglass} />
            <span>Waiting for your teacher</span>
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
        </section>
      </div>

    </ScreenShell>
  );
}
