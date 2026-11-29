"use client";

import { TappableDigi } from "@/components/characters/DigiReactions";
import { PlayerBadge } from "@/components/characters/PlayerBadge";
import { SpeechBubble } from "@/components/characters/SpeechBubble";
import { StarCounter } from "@/components/game/StarCounter";
import { AdventureFrame } from "@/components/layout/AdventureFrame";
import { GameHeader } from "@/components/layout/GameHeader";
import { Button } from "@/components/ui/Button";
import { SoundToggle } from "@/components/ui/SoundToggle";
import type { Avatar } from "@/lib/assets";
import type { BackdropScene } from "@/components/layout/AdventureBackdrop";
import type { DigiLineId, DigiMood } from "@/lib/digiLines";
import { MissionTrail } from "./MissionTrail";
import styles from "./MissionShell.module.css";

type MissionShellProps = {
  scene: BackdropScene;
  /** How alive the world looks (CSS filter on the artwork). */
  sceneFilter?: string;
  avatar: Avatar;
  nickname: string;
  stars: number;
  starBump?: number;
  /** Mission names for the progress trail, and the current one (zero-based). */
  steps: string[];
  current: number;
  /** "Mission 1: Footprint Detective" and its one-line instruction. */
  heading?: string;
  instruction?: string;
  line: DigiLineId;
  mood: DigiMood;
  onDigiTap?: (count: number) => void;
  /** Drawn over the artwork, behind the activity (the world's restore celebration). */
  overlay?: React.ReactNode;
  /** Teacher/tester shortcut shown only in preview mode. */
  onPreviewSkip?: () => void;
  children: React.ReactNode;
};

/**
 * The frame every mission shares: the world's artwork, the HUD, the mission
 * trail with the title and instruction, Digi with his dialogue, and the
 * activity area. Worlds 02–04 can reuse it with their own scene and content.
 */
export function MissionShell(props: MissionShellProps) {
  const { scene, sceneFilter, avatar, nickname, stars, starBump, steps, current, heading, instruction, line, mood, onDigiTap, onPreviewSkip, overlay, children } = props;
  return (
    <AdventureFrame
      scene={scene}
      sceneVariant="clear"
      sceneFilter={sceneFilter}
      sceneOverlay={overlay}
      fixed
      header={
        <GameHeader
          start={
            <Button variant="secondary" icon="back" href="/map" className={styles.back}>
              Map
            </Button>
          }
          end={
            <>
              <PlayerBadge avatar={avatar} nickname={nickname} />
              <StarCounter found={stars} total={4} bump={starBump} />
              <SoundToggle />
            </>
          }
        />
      }
    >
      <div className={styles.shell}>
        <div className={styles.top}>
          <MissionTrail steps={steps} current={current} />
          {heading && <h1 className={styles.heading}>{heading}</h1>}
          {instruction && <p className={styles.instruction}>{instruction}</p>}
          {onPreviewSkip && (
            <button type="button" className={styles.skip} onClick={onPreviewSkip}>
              Skip (preview)
            </button>
          )}
        </div>
        <div className={styles.stage}>
          <section className={styles.guide} aria-label="Digi">
            <SpeechBubble line={line} tail="bottom" speaker="Digi" className={styles.bubble} />
            <div className={styles.stand}>
              <TappableDigi mood={mood} onReact={onDigiTap} className={styles.digi} sizes="(orientation: portrait) 24vw, 18vw" />
            </div>
          </section>
          <section className={styles.play}>{children}</section>
        </div>
      </div>
    </AdventureFrame>
  );
}
