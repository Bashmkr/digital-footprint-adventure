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
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { useProgress } from "@/lib/progress";
import { useLiveRoom } from "@/lib/live/useLiveRoom";
import { AvatarHeadshot } from "@/components/characters/AvatarHeadshot";
import { useSound } from "@/lib/sound";
import { formatRoomCode } from "@/lib/validation";
import styles from "./LobbyScreen.module.css";

/** After a reaction, Digi goes back to his calm "waiting" state. */
const MOOD_MS = 4000;

/**
 * Student lobby: Digi and the child's explorer meet in front of the Footprint
 * Forest portal. The student starts (or continues) the adventure themselves;
 * progress is saved on this device.
 */
export function LobbyScreen() {
  const router = useRouter();
  const { player, ready, leave } = usePlayer();
  const { say, stop } = useSound();
  const { stars } = useProgress();
  const avatar = getAvatar(player?.avatarId);
  const leaving = useRef(false);
  const greeted = useRef(false);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Live class mode: wait in the teacher's room until the teacher presses Start.
  const liveCode = player?.live ? player.roomCode : null;
  const { room, players } = useLiveRoom(liveCode);
  const waiting = Boolean(liveCode) && room?.status === "waiting";
  const removed = Boolean(liveCode) && room !== undefined && players.length > 0 && !players.some((p) => p.id === player?.live?.id);
  const [line, setLine] = useState<DigiLineId>(liveCode ? "lobbyWait" : "lobbyIn");
  const [reacting, setReacting] = useState(true);
  const [confirmLeave, setConfirmLeave] = useState(false);

  // No join details in this tab: send the student to the join screen.
  useEffect(() => {
    if (ready && !leaving.current && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  useEffect(() => {
    if (player && avatar && !greeted.current) {
      greeted.current = true;
      say(player.live ? "lobbyWait" : "lobbyIn");
      moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
    }
  }, [player, avatar, say]);

  useEffect(() => () => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
  }, []);

  // The teacher pressed Start: everyone goes to the map together.
  const started = Boolean(liveCode) && room?.status === "playing" && !removed;
  useEffect(() => {
    if (!started || leaving.current) return;
    setLine("lobbyGo");
    say("lobbyGo");
    const t = setTimeout(() => router.push("/map"), 1800);
    return () => clearTimeout(t);
  }, [started, say, router]);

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
              <StarCounter found={stars} total={4} />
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
          <p className={styles.message}>
            {started
              ? "Your teacher started the adventure. Here we go!"
              : waiting
              ? "You're ready! Your teacher will start the adventure soon."
              : stars > 0
                ? `Welcome back! You have ${stars} Cyber Star${stars === 1 ? "" : "s"}.`
                : "You're ready! Tap Start Adventure to begin."}
          </p>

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
            {waiting || started ? (
              <li className={started ? styles.done : styles.now} aria-current={started ? undefined : "step"}>
                <span className={styles.mark}>
                  <Icon name={started ? "check" : "hourglass"} size={24} />
                </span>
                <span role="status">{started ? "Your teacher started!" : "Waiting for your teacher"}</span>
                {!started && (
                  <span className={styles.dots} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                )}
              </li>
            ) : (
              <li className={styles.done}>
                <span className={styles.mark}>
                  <Icon name="check" size={26} />
                </span>
                You met Digi
              </li>
            )}
            <li className={started ? styles.now : waiting ? styles.next : styles.now} aria-current={waiting ? undefined : "step"}>
              <span className={styles.mark}>
                <Icon name="rocket" size={24} />
              </span>
              {stars > 0 ? "Keep exploring" : "Adventure starts"}
            </li>
          </ol>

          {liveCode && !removed ? (
            <div className={styles.crew}>
              <h2 className={styles.crewTitle}>Your class ({players.length})</h2>
              <ul className={styles.seats}>
                {players.slice(0, 7).map((p) => {
                  const a = getAvatar(p.avatarId);
                  return (
                    <li key={p.id} className={p.id === player.live?.id ? styles.me : undefined} title={p.nickname}>
                      {a && <AvatarHeadshot avatar={a} size={52} />}
                      <span className={styles.ready}>{p.id === player.live?.id ? "You" : p.nickname}</span>
                    </li>
                  );
                })}
                {players.length > 7 && <li className={styles.more}>+{players.length - 7}</li>}
              </ul>
            </div>
          ) : null}

          {!waiting && !started && (
            <Button size="xl" icon="rocket" onClick={() => router.push("/map")} className={styles.start} autoFocus>
              {stars > 0 ? "Continue Adventure" : "Start Adventure"}
            </Button>
          )}
          {removed && <p className={styles.saved}>Your teacher&apos;s room has changed. You can keep playing on your own.</p>}
          <p className={styles.saved}>Your Cyber Stars are saved on this device.</p>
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
