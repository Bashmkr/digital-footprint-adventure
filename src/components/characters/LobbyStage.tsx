"use client";

import { CyberStar } from "@/components/game/CyberStar";
import { HoverPad, PortalRing } from "@/components/game/PortalRing";
import type { Avatar } from "@/lib/assets";
import type { DigiMood } from "@/lib/digiLines";
import { TappableDigi } from "./DigiReactions";
import { TappableExplorer } from "./TappableExplorer";
import styles from "./LobbyStage.module.css";

type LobbyStageProps = {
  avatar: Avatar;
  mood: DigiMood;
  onDigiTap: (count: number) => void;
  onExplorerTap: () => void;
  onStarTap: () => void;
};

/**
 * Lobby stage: Digi and the child's explorer side by side on hover pads in
 * front of the Footprint Forest portal, with four empty Cyber Stars to tap.
 */
export function LobbyStage({ avatar, mood, onDigiTap, onExplorerTap, onStarTap }: LobbyStageProps) {
  return (
    <div className={styles.stage}>
      <PortalRing className={styles.portal} />
      <p className={styles.nextStop}>
        <span className={styles.nextLabel}>Next stop</span>
        Footprint Forest
      </p>
      <div className={styles.starRow}>
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            type="button"
            className={[styles.star, styles[`star${i}`]].join(" ")}
            onClick={onStarTap}
            aria-label="Cyber Star still to find"
          >
            <CyberStar size={44} state="empty" />
          </button>
        ))}
      </div>
      <div className={[styles.spot, styles.digiSpot].join(" ")}>
        <HoverPad className={styles.pad} />
        <TappableDigi className={styles.figure} enter mood={mood} onReact={onDigiTap} sizes="(max-width: 900px) 30vw, 18vw" />
      </div>
      <div className={[styles.spot, styles.explorerSpot].join(" ")}>
        <HoverPad className={styles.pad} />
        <TappableExplorer avatar={avatar} enter onTap={onExplorerTap} className={styles.figure} sizes="(max-width: 900px) 30vw, 18vw" />
      </div>
    </div>
  );
}
