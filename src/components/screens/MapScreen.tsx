"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { FlyingStar } from "@/components/game/FlyingStar";
import { RewardOverlay } from "@/components/game/RewardOverlay";
import { StarCounter } from "@/components/game/StarCounter";
import { IslandMap } from "@/components/map/IslandMap";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { WORLDS, getAvatar, type WorldId } from "@/lib/assets";
import { DIGI_LINES, DIGI_TAP_LINES, type DigiLineId } from "@/lib/digiLines";
import { DIGI_REACTIONS } from "@/lib/digiReactions";
import { MAP_ART } from "@/lib/mapArt";
import { usePlayer } from "@/lib/player";
import { useProgress, type WorldState } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { WORLD_CONTENT, worldNumber } from "@/lib/worldContent";
import styles from "./MapScreen.module.css";

const MOOD_MS = 4000;
const MAP_TAP_LINES: readonly DigiLineId[] = ["mapTap", ...DIGI_TAP_LINES];
const LAST = WORLDS[WORLDS.length - 1].id;
const nextOf = (id: WorldId): WorldId | null => WORLDS[WORLDS.findIndex((w) => w.id === id) + 1]?.id ?? null;

/** Behind the map: the same artwork, softly blurred, so wide screens feel like open sea. */
const MAP_SCENE = { src: MAP_ART.src, srcSet: MAP_ART.srcSet, position: "50% 50%" };

/**
 * Reward sequence after a world is finished:
 *   reward    star celebration dialog (Digi Excited), Continue
 *   flying    the star flies into the Cyber Stars counter, which bounces
 *   unlocking the next island's lock pops off, colour fades in, Digi walks over (Happy)
 */
type Phase = "idle" | "reward" | "flying" | "unlocking";

/**
 * The Adventure World Map: four islands, one open at a time. Tapping an open
 * island goes to its World Introduction screen; tapping a locked one makes Digi
 * explain which world to finish first.
 */
export function MapScreen() {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf, current, justCompleted, clearJustCompleted } = useProgress();
  const { say, play } = useSound();
  const avatar = getAvatar(player?.avatarId);
  const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const greeted = useRef(false);
  const [line, setLine] = useState<DigiLineId>("mapStart");
  const [reacting, setReacting] = useState(true);
  const [phase, setPhase] = useState<Phase>("idle");
  const [rewardWorld, setRewardWorld] = useState<WorldId | null>(null);
  const [flyFrom, setFlyFrom] = useState<DOMRect | null>(null);
  const [shownStars, setShownStars] = useState<number | null>(null);
  const [bump, setBump] = useState(0);
  const [celebrate, setCelebrate] = useState<WorldId | null>(null);
  const [unlocking, setUnlocking] = useState<WorldId | null>(null);
  const [digiAt, setDigiAt] = useState<WorldId>(current ?? LAST);

  useEffect(() => {
    if (ready && (!player || !avatar)) router.replace("/join");
  }, [ready, player, avatar, router]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const speak = useCallback(
    (id: DigiLineId) => {
      setLine(id);
      setReacting(true);
      say(id);
      if (moodTimer.current) clearTimeout(moodTimer.current);
      moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
    },
    [say],
  );

  // First visit: celebrate a world just finished, or invite the child to play.
  useEffect(() => {
    if (!player || !loaded || greeted.current) return;
    greeted.current = true;
    if (justCompleted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRewardWorld(justCompleted);
      setShownStars(Math.max(0, stars - 1));
      setDigiAt(justCompleted);
      setLine(DIGI_REACTIONS.starEarned.line);
      setPhase("reward");
      clearJustCompleted();
      return;
    }
    setDigiAt(current ?? LAST);
    const first: DigiLineId = !current ? DIGI_REACTIONS.allStars.line : stars === 0 ? "mapStart" : "mapTap";
    setLine(first);
    say(first);
    moodTimer.current = setTimeout(() => setReacting(false), MOOD_MS);
  }, [player, loaded, justCompleted, current, stars, say, clearJustCompleted]);

  useEffect(
    () => () => {
      if (moodTimer.current) clearTimeout(moodTimer.current);
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  if (!player || !avatar || !loaded) {
    return (
      <AdventureFrame immersive header={<GameHeader overlay />} scene={MAP_SCENE}>
        {null}
      </AdventureFrame>
    );
  }

  const next = rewardWorld ? nextOf(rewardWorld) : null;
  const holding = phase === "reward" || phase === "flying";
  // While the reward plays, the next island still looks locked until it opens.
  const shownState = (id: WorldId): WorldState => (holding && id === next ? "locked" : stateOf(id));

  const onContinue = (from: DOMRect | null) => {
    if (phase !== "reward") return;
    setPhase("flying");
    setFlyFrom(from ?? new DOMRect(window.innerWidth / 2 - 48, window.innerHeight / 2 - 48, 96, 96));
  };

  const onLand = () => {
    setFlyFrom(null);
    setShownStars(null);
    setBump((b) => b + 1);
    setCelebrate(rewardWorld);
    play("star");
    if (!next) {
      setPhase("idle");
      speak(DIGI_REACTIONS.allStars.line);
      return;
    }
    setPhase("unlocking");
    setUnlocking(next);
    later(() => play("unlock"), 250);
    later(() => {
      setDigiAt(next);
      speak(DIGI_REACTIONS.worldUnlocked.line);
    }, 700);
    later(() => {
      setUnlocking(null);
      setPhase("idle");
    }, 2600);
  };

  const onIsland = (id: WorldId, state: WorldState) => {
    if (holding) return;
    if (state === "locked") {
      speak(WORLD_CONTENT[id].lockedLine);
      return;
    }
    router.push(`/world/${id}`);
  };

  const rewardName = rewardWorld ? WORLDS.find((w) => w.id === rewardWorld)!.name : "";

  return (
    <AdventureFrame
      immersive
      scene={MAP_SCENE}
      className={styles.main}
      header={
        <GameHeader
          overlay
          end={
            <>
              <PlayerBadge avatar={avatar} nickname={player.nickname} />
              <StarCounter found={shownStars ?? stars} total={4} bump={bump} />
              <SoundToggle />
            </>
          }
        />
      }
    >
      <h1 className="visually-hidden">Adventure map</h1>
      <IslandMap
        stateOf={shownState}
        current={holding ? null : current}
        digiAt={digiAt}
        celebrate={celebrate}
        unlocking={unlocking}
        line={line}
        mood={reacting || holding ? DIGI_LINES[line].mood : "waiting"}
        onIsland={onIsland}
        onDigiTap={(n) => speak(MAP_TAP_LINES[(n - 1) % MAP_TAP_LINES.length])}
      />
      {rewardWorld && (
        <RewardOverlay
          open={phase === "reward"}
          worldLabel={`World ${worldNumber(rewardWorld)}: ${rewardName}`}
          onContinue={onContinue}
        />
      )}
      {flyFrom && <FlyingStar from={flyFrom} onLand={onLand} />}
    </AdventureFrame>
  );
}
