"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AvatarHeadshot } from "@/components/characters/AvatarHeadshot";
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
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { usePreview } from "@/lib/preview";
import { useSound } from "@/lib/sound";
import { formatRoomCode } from "@/lib/validation";
import styles from "./LobbyScreen.module.css";

/** After a reaction, Digi goes back to his calm "waiting" state. */
const MOOD_MS = 4000;
/** Empty seats in "Your crew" until the backend can show real classmates. */
const EMPTY_SEATS = 3;

/**
 * Student lobby: Digi and the child's explorer wait together in front of the
 * Footprint Forest portal. Visual only: no realtime connection yet, so the
 * teacher's "start" and classmates arrive in the backend phase.
 */
export function LobbyScreen() {
  const router = useRouter();
  const { player, ready, leave } = usePlayer();
  const { say, stop } = useSound();
  const preview = usePreview();
  const avatar = getAvatar(player?.avatarId);
  const leaving = useRef(false);
  const greeted = useRef(false);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [line, setLine] = useState<DigiLineId>("lobbyIn");
  const [reacting, setReacting] = useState(true);
  const [confirmLeave, setConfirmLeave] = useState(false);

  // No join details in this tab: send the student to the join screen.
  useEffect(() => {
    if (ready && !leaving.current && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  useEffect(() => {
    if (player && avatar && !greeted.current) {
      greeted.current = true;
      say("lobbyIn");
      moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
    }
  }, [player, avatar, say]);

  useEffect(() => () => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
  }, []);

  if (!player || !avatar) {
    return <AdventureFrame header={<GameHeader />}>{null}</AdventureFrame>;
  }

  const speak = (id: DigiLineId) => {
    setLine(id);
    setReacting(true);
    say(id);
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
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
            mood={reacting ? DIGI_LINES[line].mood : "waiting"}
            onDigiTap={(n) => speak(DIGI_TAP_LINES[(n - 1) % DIGI_TAP_LINES.length])}
            onExplorerTap={() => speak("explorerTap")}
            onStarTap={() => speak("starTap")}
          />
        </section>

        <section className={styles.card} aria-labelledby="lobby-title">
          <h1 id="lobby-title" className={styles.title}>
            You are in, <span className={styles.name}>{player.nickname}</span>!
          </h1>
          <p className={styles.message}>You&apos;re ready! Your teacher will start the adventure soon.</p>

          <p className={styles.room}>
            <span className={styles.roomLabel}>Your room</span>
            <span className={styles.roomCode}>{formatRoomCode(player.roomCode)}</span>
          </p>

          <ol className={styles.steps} aria-label="Your status">
            <li className={styles.done}>
              <span className={styles.mark}>
                <Icon name="check" size={26} />
              </span>
              You joined
            </li>
            <li className={styles.now} aria-current="step">
              <span className={styles.mark}>
                <Icon name="hourglass" size={24} />
              </span>
              <span role="status">Waiting for your teacher</span>
              <span className={styles.dots} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </li>
            <li className={styles.next}>
              <span className={styles.mark}>
                <Icon name="rocket" size={24} />
              </span>
              Adventure starts
            </li>
          </ol>

          <div className={styles.crew}>
            <h2 className={styles.crewTitle}>Your crew</h2>
            <ul className={styles.seats}>
              <li className={styles.me}>
                <AvatarHeadshot avatar={avatar} size={64} />
                <span className={styles.ready}>Ready</span>
              </li>
              {Array.from({ length: EMPTY_SEATS }, (_, i) => (
                <li key={i} className={styles.empty} aria-hidden="true" />
              ))}
            </ul>
            <p className={styles.crewNote}>Classmates will appear here.</p>
          </div>
        </section>
      </div>

      {preview && (
        // Test only (?preview=1): stands in for the teacher's Start button until the backend exists.
        <Button icon="rocket" onClick={() => router.push("/map")} className={styles.previewStart}>
          Teacher started (preview)
        </Button>
      )}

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
