"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Digi } from "@/components/characters/Digi";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { StarCounter } from "@/components/game/StarCounter";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar, type WorldId } from "@/lib/assets";
import { usePlayer } from "@/lib/player";
import { usePreview } from "@/lib/preview";
import { useProgress } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { worldNumber } from "@/lib/worldContent";
import styles from "./MissionSoonScreen.module.css";

/**
 * Placeholder for a world's mission until the missions are built.
 * In preview mode (?preview=1) it also offers "Finish mission (preview)" so the
 * map's locks, stars and trail can be tested end to end.
 */
export function MissionSoonScreen({ worldId }: { worldId: WorldId }) {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf, completeWorld } = useProgress();
  const { say } = useSound();
  const preview = usePreview();
  const avatar = getAvatar(player?.avatarId);
  const world = WORLDS.find((w) => w.id === worldId)!;
  const state = stateOf(worldId);
  const greeted = useRef(false);

  useEffect(() => {
    if (!ready) return;
    if (!player || !avatar) router.replace("/join");
    else if (!loaded) return;
    else if (state === "locked") router.replace("/map");
  }, [ready, loaded, player, avatar, state, router]);

  useEffect(() => {
    if (player && avatar && loaded && state !== "locked" && !greeted.current) {
      greeted.current = true;
      say("missionSoon");
    }
  }, [player, avatar, loaded, state, say]);

  const scene = { src: world.medium, srcSet: `${world.thumb} 640w, ${world.medium} 1366w`, position: world.focus };

  if (!player || !avatar || !loaded || state === "locked") {
    return <AdventureFrame header={<GameHeader />} scene={scene}>{null}</AdventureFrame>;
  }

  const finish = () => {
    completeWorld(worldId);
    router.push("/map");
  };

  return (
    <AdventureFrame
      scene={scene}
      header={
        <GameHeader
          start={
            <Button variant="secondary" icon="back" href={`/world/${worldId}`} className={styles.back}>
              Back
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
        <section className={styles.card} aria-labelledby="mission-title">
          <Digi mood="thinking" className={styles.digi} sizes="20vw" />
          <div className={styles.body}>
            <p className={styles.kicker}>World {worldNumber(worldId)} mission</p>
            <h1 id="mission-title" className={styles.title}>
              {world.name}
            </h1>
            <SpeechBubble line="missionSoon" tail="left" speaker="Digi" className={styles.bubble} />
            <div className={styles.actions}>
              <Button href="/map" variant="secondary" size="lg" icon="back">
                Back to Map
              </Button>
              {preview && (
                <Button size="lg" variant="reward" icon="check" onClick={finish}>
                  Finish mission (preview)
                </Button>
              )}
            </div>
          </div>
        </section>
      </div>
    </AdventureFrame>
  );
}
