"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DigiHeadshot } from "@/components/characters/DigiHeadshot";
import { LobbyStage } from "@/components/characters/LobbyStage";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { StarCounter } from "@/components/game/StarCounter";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { getAvatar } from "@/lib/assets";
import { DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { useSound } from "@/lib/sound";
import { formatRoomCode } from "@/lib/validation";
import styles from "./LobbyScreen.module.css";

/**
 * Student lobby: Digi and the child's explorer wait together in front of the
 * Footprint Forest portal. Visual only: no realtime connection yet, so the
 * teacher's "start" and classmates arrive in the backend phase.
 */
export function LobbyScreen() {
  const router = useRouter();
  const { player, ready, leave } = usePlayer();
  const { say, stop } = useSound();
  const avatar = getAvatar(player?.avatarId);
  const leaving = useRef(false);
  const greeted = useRef(false);
  const [line, setLine] = useState<DigiLineId>("lobbyIn");
  const [confirmLeave, setConfirmLeave] = useState(false);

  // No join details in this tab: send the student to the join screen.
  useEffect(() => {
    if (ready && !leaving.current && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  useEffect(() => {
    if (player && avatar && !greeted.current) {
      greeted.current = true;
      say("lobbyIn");
    }
  }, [player, avatar, say]);

  if (!player || !avatar) {
    return <AdventureFrame header={<GameHeader />}>{null}</AdventureFrame>;
  }

  const speak = (id: DigiLineId) => {
    setLine(id);
    say(id);
  };

  const doLeave = () => {
    leaving.current = true;
    stop();
    router.push("/");
    leave();
  };

  return (
    <AdventureFrame
      header={
        <GameHeader
          start={
            <Button variant="secondary" icon="home" onClick={() => setConfirmLeave(true)} className={styles.leave}>
              Leave
            </Button>
          }
          end={
            <>
              <PlayerBadge avatar={avatar} nickname={player.nickname} />
              <StarCounter found={0} total={4} />
              <SoundToggle />
            </>
          }
        />
      }
    >
      <div className={styles.layout}>
        <section className={styles.scene} aria-label="Digi and your explorer">
          <SpeechBubble line={line} tail="bottom" speaker="Digi" className={styles.bubble} />
          <LobbyStage
            avatar={avatar}
            onDigiTap={(n) => speak(DIGI_TAP_LINES[(n - 1) % DIGI_TAP_LINES.length])}
            onStarTap={() => speak("starTap")}
          />
        </section>

        <section className={styles.card} aria-labelledby="lobby-title">
          <h1 id="lobby-title" className={styles.title}>
            You are in, <span className={styles.name}>{player.nickname}</span>!
          </h1>
          <p className={styles.room}>
            <Icon name="check" size={28} className={styles.roomIcon} />
            Room <span className={styles.roomCode}>{formatRoomCode(player.roomCode)}</span>
          </p>
          <div className={styles.waiting} role="status">
            <Icon name="hourglass" size={32} className={styles.hourglass} />
            <span>Waiting for your teacher</span>
            <span className={styles.dots} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>
          <p className={styles.tip}>Tap Digi or a star while you wait!</p>
        </section>
      </div>

      <Dialog
        open={confirmLeave}
        onClose={() => setConfirmLeave(false)}
        title="Leave the adventure?"
        badge={<DigiHeadshot size={112} />}
        actions={
          <>
            <Button variant="secondary" size="lg" icon="home" onClick={doLeave}>
              Leave
            </Button>
            <Button size="lg" icon="check" onClick={() => setConfirmLeave(false)} autoFocus>
              Stay
            </Button>
          </>
        }
      >
        <p className={styles.dialogText}>You will need the room code to come back.</p>
      </Dialog>
    </AdventureFrame>
  );
}
