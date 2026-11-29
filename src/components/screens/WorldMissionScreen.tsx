"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FlyingStar } from "@/components/game/FlyingStar";
import { RestoreEffect } from "@/components/game/RestoreEffect";
import { RewardOverlay } from "@/components/game/RewardOverlay";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { ChallengeQuiz } from "@/components/missions/ChallengeQuiz";
import { DiscoverGrid } from "@/components/missions/DiscoverGrid";
import { MissionComplete, NextChoice, StoryCard } from "@/components/missions/MissionPanels";
import { MissionShell } from "@/components/missions/MissionShell";
import { SortDeck } from "@/components/missions/SortDeck";
import { TrailQuiz } from "@/components/missions/TrailQuiz";
import { WORLDS, getAvatar, type WorldId } from "@/lib/assets";
import type { IconName } from "@/components/ui/iconPaths";
import type { DigiLineId } from "@/lib/digiLines";
import { useMissionStep } from "@/lib/missions/missionProgress";
import type { Mission, WorldMissions } from "@/lib/missions/types";
import { useDigiGuide } from "@/lib/missions/useDigiGuide";
import { usePlayer } from "@/lib/player";
import { usePreview } from "@/lib/preview";
import { useProgress } from "@/lib/progress";
import { useSound } from "@/lib/sound";
import { worldNumber } from "@/lib/worldContent";

/**
 * A world's missions, played in order inside one page:
 *   story → mission 1 … mission n (each ends with "Mission complete") → reward → next choice.
 * The world's artwork starts faded and comes back to life as missions are finished.
 * The student's place is saved, so Back to Map and returning resumes the same mission.
 */
type Phase = "play" | "complete" | "reward" | "flying" | "choose";

/** Picture for the next world on the "is open!" card. */
const WORLD_ICON: Record<WorldId, IconName> = {
  "footprint-forest": "map",
  "privacy-castle": "castle",
  "password-mountain": "key",
  "cyber-hero-island": "star",
};

export function WorldMissionScreen({ worldId, content }: { worldId: WorldId; content: WorldMissions }) {
  const router = useRouter();
  const { player, ready } = usePlayer();
  const { loaded, stars, stateOf, completeWorld } = useProgress();
  const { play } = useSound();
  const preview = usePreview();
  const avatar = getAvatar(player?.avatarId);
  const world = WORLDS.find((w) => w.id === worldId)!;
  const index = WORLDS.findIndex((w) => w.id === worldId);
  const nextWorld = WORLDS[index + 1] ?? null;
  const state = stateOf(worldId);
  const { step, setStep } = useMissionStep(worldId);
  const [phase, setPhase] = useState<Phase>("play");
  const [partial, setPartial] = useState(0);
  const [flyFrom, setFlyFrom] = useState<DOMRect | null>(null);
  const [bump, setBump] = useState(0);
  const [opened, setOpened] = useState(false);
  const [round, setRound] = useState(0);
  const [firstStar, setFirstStar] = useState<boolean | null>(null);
  const { line, mood, speak } = useDigiGuide(content.story.line, "thinking");
  const greeted = useRef(false);

  const missions = content.missions;
  const total = missions.length;
  // step: 0 = story, 1..total = that mission
  const missionIndex = step === null ? -1 : step - 1;
  const mission: Mission | null = missionIndex >= 0 && missionIndex < total ? missions[missionIndex] : null;

  useEffect(() => {
    if (!ready) return;
    if (!player || !avatar) router.replace("/join");
    else if (!loaded) return;
    else if (state === "locked") router.replace("/map");
  }, [ready, loaded, player, avatar, state, router]);

  // Remember once whether this run earns a new star (finishing it changes the state).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (loaded && firstStar === null) setFirstStar(state !== "completed");
  }, [loaded, state, firstStar]);

  // Greet with the story, or with the mission the student is coming back to.
  useEffect(() => {
    if (greeted.current || step === null || !loaded || !player) return;
    greeted.current = true;
    speak(step === 0 ? content.story.line : missions[step - 1].intro, true);
  }, [step, loaded, player, speak, content.story.line, missions]);

  const worldScene = { src: world.large, srcSet: `${world.medium} 1366w, ${world.large} 1920w`, position: world.focus };
  const playScene = content.scenes?.play ?? worldScene;

  if (!player || !avatar || !loaded || state === "locked" || step === null) {
    return <AdventureFrame header={<GameHeader />} scene={playScene} sceneVariant="clear">{null}</AdventureFrame>;
  }

  // How alive the world looks: faded at the start, full colour when restored.
  const doneCount = phase === "reward" || phase === "flying" || phase === "choose" ? total : Math.max(0, missionIndex) + (phase === "complete" ? 1 : 0);
  const finalQuestions = mission?.activity.kind === "challenge" ? mission.activity.questions.length : 1;
  const magic = Math.min(1, (doneCount + (phase === "play" && mission?.activity.kind === "challenge" ? partial / finalQuestions : 0)) / total);
  const sceneFilter = magic >= 1 ? "none" : `saturate(${(0.2 + 0.8 * magic).toFixed(2)}) brightness(${(0.68 + 0.32 * magic).toFixed(2)})`;

  const startMission = (n: number) => {
    setStep(n);
    setPhase("play");
    setPartial(0);
    setRound((r) => r + 1);
    speak(missions[n - 1].intro, true);
  };

  const missionDone = () => {
    if (!mission) return;
    if (missionIndex === total - 1) {
      play("celebrate");
      speak(content.restored, true);
      setTimeout(() => setPhase("reward"), 1600);
      setPhase("complete");
      return;
    }
    play("unlock");
    speak(mission.done, true);
    setPhase("complete");
  };

  const collect = (from: DOMRect | null) => {
    if (phase !== "reward") return;
    if (!firstStar) {
      finish(false);
      return;
    }
    setPhase("flying");
    setFlyFrom(from ?? new DOMRect(window.innerWidth / 2 - 48, window.innerHeight / 2 - 48, 96, 96));
  };

  const finish = (earned: boolean) => {
    setFlyFrom(null);
    if (earned) {
      completeWorld(worldId, { celebrated: true });
      setBump((b) => b + 1);
      play("star");
      setOpened(Boolean(nextWorld));
      if (nextWorld) setTimeout(() => play("unlock"), 600);
    }
    setStep(null);
    setPhase("choose");
    speak(earned ? content.reward.unlocked : content.reward.again, true);
  };

  // Which background: the explored forest, the magic tree for the final challenge, the restored forest at the end.
  const ended = phase === "reward" || phase === "flying" || phase === "choose";
  const finalScene = content.scenes?.final ?? playScene;
  const scene = ended ? (content.scenes?.restored ?? finalScene) : missionIndex === total - 1 ? finalScene : playScene;

  const say = (id: DigiLineId) => speak(id);
  // The restore celebration: sparkles build up during the final challenge, then the full effect.
  const onFinal = missionIndex === total - 1;
  const restoredNow = ended || (phase === "complete" && onFinal);
  const finalLevel = onFinal && phase === "play" ? partial / finalQuestions : 0;
  const heading = mission ? (missionIndex === total - 1 ? `Final Challenge: ${mission.title}` : `Mission ${missionIndex + 1}: ${mission.title}`) : undefined;
  const trailAt = phase === "choose" || phase === "reward" || phase === "flying" ? total : phase === "complete" ? missionIndex + 1 : Math.max(0, missionIndex);
  const showReward = phase === "reward" || phase === "flying";
  const rewardLine = firstStar ? content.reward.firstStar : content.reward.again;

  let body: React.ReactNode;
  if (phase === "choose") {
    body = (
      <NextChoice
        nextName={nextWorld?.name ?? null}
        nextHref={nextWorld ? `/world/${nextWorld.id}` : null}
        nextColor={nextWorld?.accent}
        nextIcon={nextWorld ? WORLD_ICON[nextWorld.id] : undefined}
        justOpened={opened}
      />
    );
  } else if (step === 0) {
    body = <StoryCard title={content.story.title} text={content.story.text} token={content.token} onStart={() => startMission(1)} />;
  } else if (phase === "complete" || showReward) {
    body =
      missionIndex < total - 1 ? (
        <MissionComplete number={missionIndex + 1} total={total} next={missions[missionIndex + 1].title} token={content.token} onNext={() => startMission(missionIndex + 2)} />
      ) : null;
  } else if (mission) {
    const a = mission.activity;
    const key = `${mission.id}-${round}`;
    body =
      a.kind === "discover" ? (
        <DiscoverGrid key={key} activity={a} onSay={say} onDone={missionDone} />
      ) : a.kind === "sort" ? (
        <SortDeck key={key} activity={a} onSay={say} onDone={missionDone} />
      ) : a.kind === "trail" ? (
        <TrailQuiz key={key} activity={a} onSay={say} onDone={missionDone} />
      ) : (
        <ChallengeQuiz key={key} activity={a} onSay={say} onProgress={setPartial} onDone={missionDone} />
      );
  }

  return (
    <MissionShell
      scene={scene}
      sceneFilter={sceneFilter}
      avatar={avatar}
      nickname={player.nickname}
      stars={stars}
      starBump={bump}
      steps={missions.map((m) => m.short)}
      current={trailAt}
      heading={phase === "play" && mission ? heading : `World ${worldNumber(worldId)}: ${world.name}`}
      instruction={phase === "play" ? mission?.instruction : undefined}
      line={line}
      mood={mood}
      onDigiTap={() => speak(mission && phase === "play" ? mission.intro : line)}
      onPreviewSkip={preview && phase === "play" && mission ? missionDone : undefined}
      overlay={<RestoreEffect kind={content.restoreEffect} level={finalLevel} restored={restoredNow} />}
    >
      {body}
      <RewardOverlay
        open={phase === "reward"}
        worldLabel={`World ${worldNumber(worldId)}: ${world.name}`}
        title={firstStar ? "Cyber Star earned!" : `${world.name} restored!`}
        line={rewardLine}
        mood="celebrating"
        action={firstStar ? "Collect Star" : "Continue"}
        star={Boolean(firstStar)}
        onContinue={collect}
      />
      {flyFrom && <FlyingStar from={flyFrom} onLand={() => finish(true)} />}
    </MissionShell>
  );
}
