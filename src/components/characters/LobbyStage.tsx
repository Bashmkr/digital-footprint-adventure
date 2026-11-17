"use client";

import { CyberStar } from "@/components/game/CyberStar";
import { HoverPad, PortalRing } from "@/components/game/PortalRing";
import type { Avatar } from "@/lib/assets";
import { TappableDigi } from "./DigiReactions";
import { TappableExplorer } from "./TappableExplorer";
import styles from "./LobbyStage.module.css";

type LobbyStageProps = {
  avatar: Avatar;
  onDigiTap: (count: number) => void;
  onStarTap: () => void;
};

/**
 * Lobby stage: Digi and the child's explorer side by side on hover pads in
 * front of the Footprint Forest portal, with four empty Cyber Stars to tap.
 */
export function LobbyStage({ avatar, onDigiTap, onStarTap }: LobbyStageProps) {
  return (
    <div className={styles.stage}>
      <PortalRing className={styles.portal} />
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
      <div className={[styles.spot, styles.digiSpot].join(" ")}>
        <HoverPad className={styles.pad} />
        <TappableDigi className={styles.figure} enter onReact={onDigiTap} sizes="(max-width: 900px) 30vw, 18vw" />
      </div>
      <div className={[styles.spot, styles.explorerSpot].join(" ")}>
        <HoverPad className={styles.pad} />
        <TappableExplorer avatar={avatar} enter className={styles.figure} sizes="(max-width: 900px) 30vw, 18vw" />
      </div>
    </div>
  );
}
