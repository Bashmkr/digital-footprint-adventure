import type { IconName } from "@/components/ui/iconPaths";
import type { DigiLineId } from "../digiLines";

/**
 * Building blocks for a world's missions. Each world supplies content in this
 * shape (see footprintForest.ts) and reuses the same mission components.
 */

/** Click-to-discover: tap the right things in a scene. */
export type DiscoverItem = {
  id: string;
  label: string;
  /** Picture for the tile (rounded icon set until illustrations are supplied). */
  icon: IconName;
  /** Optional illustration that replaces the icon (path under /public). */
  image?: string;
  correct: boolean;
  /** What Digi says when this tile is tapped. */
  line: DigiLineId;
};

/** What a right answer collects: footprints, shield pieces, keys or city lights. */
export type TokenKind = "footprint" | "shield" | "key" | "bolt";

export type DiscoverMission = {
  kind: "discover";
  items: DiscoverItem[];
  /** Label on a wrong tile after it is tapped, e.g. "Not online". */
  wrongTag: string;
  /** Label on a right tile, e.g. "Online" (default "Yes!"). */
  foundTag?: string;
  /** What the counter collects (default footprints) and its words, e.g. "Footprints found". */
  token?: TokenKind;
  countLabel?: string;
};

/** Drag and drop: sort cards into labelled baskets. */
export type SortBin = {
  id: string;
  title: string;
  hint: string;
  icon: IconName;
  /** Colour of the basket (a palette token). */
  color: string;
  /** What Digi says when a card is dropped here but belongs elsewhere. */
  wrongLine: DigiLineId;
};

export type SortCard = {
  id: string;
  text: string;
  icon: IconName;
  image?: string;
  bin: string;
  line: DigiLineId;
};

export type SortMission = { kind: "sort"; bins: [SortBin, SortBin]; cards: SortCard[] };

/** One question with its answers; used by the trail and the final challenge. */
export type ChoiceQuestion = {
  id: string;
  question: string;
  icon?: IconName;
  options: { label: string; correct?: boolean }[];
  rightLine: DigiLineId;
  wrongLine: DigiLineId;
};

/** Scenario choices along a path: each right answer lights the next stretch. */
export type TrailMission = {
  kind: "trail";
  checkpoints: ChoiceQuestion[];
  /** "Checkpoint 1 of 4" (default "Checkpoint"). */
  stepLabel?: string;
  /** Shown when every checkpoint is lit (default "The trail is glowing!"). */
  doneText?: string;
};

/** Final challenge: a few harder questions; each right answer restores the world a little more. */
export type ChallengeMission = {
  kind: "challenge";
  questions: ChoiceQuestion[];
  /** Shown when all questions are right, e.g. "The forest is back!". */
  doneText: string;
  /** Name of the lights that fill up, e.g. "Magic lights". */
  lightsLabel?: string;
};

export type MissionActivity = DiscoverMission | SortMission | TrailMission | ChallengeMission;

export type Mission = {
  id: string;
  /** Short name on the progress trail, e.g. "Detective". */
  short: string;
  title: string;
  /** One short instruction shown above the activity. */
  instruction: string;
  intro: DigiLineId;
  done: DigiLineId;
  activity: MissionActivity;
};

/** A background picture for a part of the world (falls back to the world's own art). */
export type WorldScene = { src: string; srcSet: string; position: string };

/** The world's own "restored" celebration drawn over the artwork at the end. */
export type RestoreKind = "forest" | "castle" | "mountain" | "island";

export type WorldMissions = {
  restoreEffect: RestoreKind;
  /** What the world collects on the story and "Mission complete" cards (default footprints). */
  token?: TokenKind;
  /** Illustrated backgrounds: story + missions, the final challenge, and the restored world. */
  scenes?: { play?: WorldScene; final?: WorldScene; restored?: WorldScene };
  story: { title: string; text: string; line: DigiLineId };
  missions: Mission[];
  /** Said when the last mission is finished (before the reward). */
  restored: DigiLineId;
  reward: { firstStar: DigiLineId; again: DigiLineId; unlocked: DigiLineId };
};
