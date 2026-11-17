"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { StarCounter } from "@/components/game/StarCounter";
import { IslandMap } from "@/components/map/IslandMap";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar, type WorldId } from "@/lib/assets";
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { MAP_ART } from "@/lib/mapArt";
import { usePlayer } from "@/lib/player";
import { useProgress, type WorldState } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { WORLD_CONTENT } from "@/lib/worldContent";
import styles from "./MapScreen.module.css";

const MOOD_MS = 4000;
const MAP_TAP_LINES: readonly DigiLineId[] = ["mapTap", ...DIGI_TAP_LINES];
const LAST = WORLDS[WORLDS.length - 1].id;

/** Behind the map: the same artwork, softly blurred, so wide screens feel like open sea. */
const MAP_SCENE = { src: MAP_ART.src, srcSet: MAP_ART.srcSet, position: "50% 50%" };

/**
 * The Adventure World Map: four islands, one open at a time. Tapping an open
 * island goes to its World Introduction screen; tapping a locked one makes Digi
 * explain which world to finish first.
 */
export function MapScreen() {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf, current, justCompleted, clearJustCompleted } = useProgress();
  const { say } = useSound();
  const avatar = getAvatar(player?.avatarId);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const greeted = useRef(false);
  const [line, setLine] = useState<DigiLineId>("mapStart");
  const [reacting, setReacting] = useState(true);
  const [celebrate, setCelebrate] = useState<WorldId | null>(null);
  // Digi starts on the island just finished, then walks to the next one.
  const [digiAt, setDigiAt] = useState<WorldId>(current ?? LAST);

  useEffect(() => {
    if (ready && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  const speak = (id: DigiLineId) => {
    setLine(id);
    setReacting(true);
    say(id);
    if (moodTimer.current) clearTimeout(moodTimer.current);
    moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
  };

  // First line: celebrate a world just finished, or invite the child to play.
  useEffect(() => {
    if (!player || !loaded || greeted.current) return;
    greeted.current = true;
    const first: DigiLineId = justCompleted ? (current ? "mapNext" : "mapAllDone") : !current ? "mapAllDone" : stars === 0 ? "mapStart" : "mapTap";
    if (justCompleted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCelebrate(justCompleted);
      setDigiAt(justCompleted);
      setTimeout(() => setDigiAt(current ?? LAST), 900);
      clearJustCompleted();
    } else {
      setDigiAt(current ?? LAST);
    }
    setLine(first);
    say(first);
    moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
  }, [player, loaded, justCompleted, current, stars, say, clearJustCompleted]);

  useEffect(() => () => {
    if (moodTimer.current) clearTimeout(moodTimer.current);
  }, []);

  if (!player || !avatar || !loaded) {
    return <AdventureFrame header={<GameHeader />} scene={MAP_SCENE}>{null}</AdventureFrame>;
  }

  const onIsland = (id: WorldId, state: WorldState) => {
    if (state === "locked") {
      speak(WORLD_CONTENT[id].lockedLine);
      return;
    }
    router.push(`/world/${id}`);
  };

  return (
    <AdventureFrame
      scene={MAP_SCENE}
      className={styles.main}
      header={
        <GameHeader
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
      <h1 className="visually-hidden">Adventure map</h1>
      <IslandMap
        stateOf={stateOf}
        current={current}
        digiAt={digiAt}
        celebrate={celebrate}
        line={line}
        mood={reacting ? DIGI_LINES[line].mood : "waiting"}
        onIsland={onIsland}
        onDigiTap={(n) => speak(MAP_TAP_LINES[(n - 1) % MAP_TAP_LINES.length])}
      />
    </AdventureFrame>
  );
}
