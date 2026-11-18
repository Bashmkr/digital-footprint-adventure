"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TappableDigi } from "@/components/characters/DigiReactions";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { CyberStar } from "@/components/game/CyberStar";
import { StarCounter } from "@/components/game/StarCounter";
import { WorldMarker } from "@/components/game/WorldMarker";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar, type WorldId } from "@/lib/assets";
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { usePlayer } from "@/lib/player";
import { useProgress } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { WORLD_CONTENT, worldNumber } from "@/lib/worldContent";
import styles from "./WorldIntroScreen.module.css";

const MOOD_MS = 4000;

/**
 * World Introduction: the world's own artwork, its number and title, Digi's
 * welcome, what the child will learn, and Start Mission / Back to Map.
 */
export function WorldIntroScreen({ worldId }: { worldId: WorldId }) {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf } = useProgress();
  const { say } = useSound();
  const avatar = getAvatar(player?.avatarId);
  const world = WORLDS.find((w) => w.id === worldId)!;
  const content = WORLD_CONTENT[worldId];
  const state = stateOf(worldId);
  const greeted = useRef(false);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [line, setLine] = useState<DigiLineId>(content.introLine);
  const [reacting, setReacting] = useState(true);

  // No student, or a world that is still locked: back to the right place.
  useEffect(() => {
    if (!ready) return;
    if (!player || !avatar) router.replace("/join");
    else if (!loaded) return;
    else if (state === "locked") router.replace("/map");
  }, [ready, loaded, player, avatar, state, router]);

  useEffect(() => {
    if (player && avatar && loaded && state !== "locked" && !greeted.current) {
      greeted.current = true;
      say(content.introLine);
      moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
    }
  }, [player, avatar, loaded, state, say, content.introLine]);

  useEffect(() => () => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
  }, []);

  const scene = { src: world.large, srcSet: `${world.medium} 1366w, ${world.large} 1920w`, position: world.focus };

  if (!player || !avatar || !loaded || state === "locked") {
    return <AdventureFrame header={<GameHeader />} scene={scene} sceneVariant="clear">{null}</AdventureFrame>;
  }

  const speak = (id: DigiLineId) => {
    setLine(id);
    setReacting(true);
    say(id);
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
  };

  // Each world has its own tap line first, then Digi's usual friendly lines.
  const tapLines: DigiLineId[] = [content.introLine, content.tapLine, ...DIGI_TAP_LINES];
  // The intro uses this world's own expression; later lines use their own.
  const mood = !reacting ? "waiting" : line === content.introLine ? content.mood : DIGI_LINES[line].mood;
  const done = state === "completed";

  return (
    <AdventureFrame
      scene={scene}
      sceneVariant="clear"
      header={
        <GameHeader
          start={
            <Button variant="secondary" icon="back" href="/map" className={styles.back}>
              Back to Map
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
      <div
        className={styles.layout}
        data-side={content.cardSide}
        data-world={worldId}
        style={{ ["--accent" as string]: world.accent, ["--ink" as string]: worldId === "privacy-castle" ? "#ffffff" : "#073d4b" }}
      >
        <section className={styles.guide} aria-label="Digi">
          <SpeechBubble line={line} tail="bottom" speaker="Digi" className={styles.bubble} />
          <div className={styles.stand}>
            <TappableDigi
              enter
              mood={mood}
              onReact={(n) => speak(tapLines[n % tapLines.length])}
              className={styles.digi}
              sizes="(orientation: portrait) 30vw, 20vw"
            />
          </div>
        </section>

        <section className={styles.card} aria-labelledby="world-title">
          <p className={styles.kicker}>
            <span className={styles.worldNo}>World {worldNumber(worldId)}</span>
            <span className={styles.theme}>{content.theme}</span>
            {done && (
              <span className={styles.found}>
                <CyberStar size={32} state="found" />
                <span className="visually-hidden">Star found</span>
              </span>
            )}
          </p>
          <h1 id="world-title" className={styles.title}>
            {world.name}
          </h1>
          <p className={styles.objective}>{content.objective}</p>
          <h2 className={styles.learnTitle}>You will learn</h2>
          <ul className={styles.topics}>
            {content.topics.map((t) => (
              <li key={t}>
                <WorldMarker kind={content.marker} size={30} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <Button href={`/world/${worldId}/mission`} size="xl" icon="rocket" className={styles.start}>
            {done ? "Play Again" : "Start Mission"}
          </Button>
        </section>
      </div>
    </AdventureFrame>
  );
}
