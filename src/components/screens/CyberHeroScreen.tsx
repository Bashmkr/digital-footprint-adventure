"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AvatarHeadshot } from "@/components/characters/AvatarHeadshot";
import { TappableDigi } from "@/components/characters/DigiReactions";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { CyberStar } from "@/components/game/CyberStar";
import { StarCounter } from "@/components/game/StarCounter";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar } from "@/lib/assets";
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { useProgress } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { worldNumber } from "@/lib/worldContent";
import styles from "./CyberHeroScreen.module.css";

const ISLAND = WORLDS[WORLDS.length - 1];
const SCENE = { src: ISLAND.large, srcSet: `${ISLAND.medium} 1366w, ${ISLAND.large} 1920w`, position: ISLAND.focus };
const CONFETTI = ["#02D576", "#00CEFA", "#FECC56", "#FF7449", "#844FC7"];

/**
 * The end of the adventure: Digi celebrates, the student's Cyber Hero award
 * shows all four stars, and every world can be played again.
 * Students who have not finished yet see how many stars are left.
 */
export function CyberHeroScreen() {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf } = useProgress();
  const { say, play } = useSound();
  const avatar = getAvatar(player?.avatarId);
  const [line, setLine] = useState<DigiLineId>("heroFinale");
  const greeted = useRef(false);
  const hero = stars >= WORLDS.length;

  useEffect(() => {
    if (ready && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  useEffect(() => {
    if (!loaded || !player || greeted.current) return;
    greeted.current = true;
    const first: DigiLineId = hero ? "heroFinale" : "mapTap";
    setLine(first);
    say(first);
    if (hero) play("celebrate");
  }, [loaded, player, hero, say, play]);

  if (!player || !avatar || !loaded) {
    return <AdventureFrame header={<GameHeader />} scene={SCENE} sceneVariant="clear">{null}</AdventureFrame>;
  }

  const speak = (id: DigiLineId) => {
    setLine(id);
    say(id);
  };

  return (
    <AdventureFrame
      scene={SCENE}
      sceneVariant="clear"
      sceneOverlay={
        hero ? (
          <div className={styles.confetti} aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} style={{ left: `${(i * 37) % 100}%`, background: CONFETTI[i % CONFETTI.length], animationDelay: `${(i % 9) * 0.45}s`, animationDuration: `${5 + (i % 4)}s` }} />
            ))}
          </div>
        ) : undefined
      }
      header={
        <GameHeader
          start={
            <Button variant="secondary" icon="back" href="/map" sound="back">
              Map
            </Button>
          }
          end={
            <>
              <PlayerBadge avatar={avatar} nickname={player.nickname} />
              <StarCounter found={stars} total={WORLDS.length} />
              <SoundToggle />
            </>
          }
        />
      }
    >
      <div className={styles.layout}>
        <section className={styles.guide} aria-label="Digi">
          <SpeechBubble line={line} tail="bottom" speaker="Digi" className={styles.bubble} />
          <TappableDigi
            mood={hero ? DIGI_LINES[line].mood : "happy"}
            onReact={(n) => speak(n % 2 ? "heroReplay" : DIGI_TAP_LINES[(n / 2) % DIGI_TAP_LINES.length])}
            className={styles.digi}
            sizes="(orientation: portrait) 30vw, 22vw"
          />
        </section>

        <section className={styles.award} aria-labelledby="hero-title">
          <p className={styles.kicker}>Digital Footprint Adventure</p>
          <h1 id="hero-title" className={styles.title}>
            {hero ? "Cyber Hero!" : "Almost a Cyber Hero!"}
          </h1>
          <p className={styles.to}>
            <AvatarHeadshot avatar={avatar} size={48} />
            <span>
              {hero ? "Awarded to " : "Keep going, "}
              <strong>{player.nickname}</strong>
            </span>
          </p>
          <ol className={styles.stars} aria-label={`${stars} of ${WORLDS.length} Cyber Stars`}>
            {WORLDS.map((w, i) => (
              <li key={w.id} className={i < stars ? styles.starOn : undefined} style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
                <CyberStar size={48} state={stateOf(w.id) === "completed" ? "found" : "empty"} />
              </li>
            ))}
          </ol>
          {!hero && <p className={styles.left}>Collect all 4 Cyber Stars to become a Cyber Hero.</p>}

          <h2 className={styles.replayTitle}>{hero ? "Play a world again" : "Your worlds"}</h2>
          <ul className={styles.worlds}>
            {WORLDS.map((w) => {
              const state = stateOf(w.id);
              const label = w.name;
              return (
                <li key={w.id}>
                  {state === "locked" ? (
                    <span className={[styles.world, styles.locked].join(" ")}>
                      <Icon name="lock" size={24} />
                      <span>{label}</span>
                    </span>
                  ) : (
                    <Link href={`/world/${w.id}`} aria-label={`${state === "completed" ? "Replay" : "Play"} World ${worldNumber(w.id)}: ${w.name}`} className={styles.world} style={{ ["--accent" as string]: w.accent }} onClick={() => play("press")}>
                      <Icon name={state === "completed" ? "replay" : "next"} size={24} />
                      <span>{label}</span>
                      <span className={styles.go}>{state === "completed" ? "Replay" : "Play"}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <Button size="lg" icon="map" href="/map" variant="secondary">
            See my map
          </Button>
        </section>
      </div>
    </AdventureFrame>
  );
}
