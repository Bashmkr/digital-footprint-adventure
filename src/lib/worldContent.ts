import type { DigiLineId, DigiMood } from "./digiLines";
import type { WorldId } from "./assets";

/**
 * What each world teaches, in simple Grade 1–3 English. Shown on the World
 * Introduction screens. Missions themselves are built in the next phase.
 */
export type WorldMarkerKind = "footprint" | "shield" | "lock" | "star";

export type WorldContent = {
  number: number;
  /** Short theme line under the world number. */
  theme: string;
  /** Digi's expression on this world's intro (each world uses a different one). */
  mood: DigiMood;
  /** What Digi says when tapped on this world's intro. */
  tapLine: DigiLineId;
  /** Small themed marker used for the topics. */
  marker: WorldMarkerKind;
  /** Which side the card sits on, so it leaves the world's focal point visible. */
  cardSide: "left" | "right";
  /** Digi's short welcome on the intro screen. */
  introLine: DigiLineId;
  /** Digi's hint when this world is still locked on the map. */
  lockedLine: DigiLineId;
  /** One-sentence learning goal. */
  objective: string;
  /** Three short topics from the curriculum. */
  topics: [string, string, string];
};

export const WORLD_CONTENT: Record<WorldId, WorldContent> = {
  "footprint-forest": {
    theme: "A magical digital forest",
    mood: "excited",
    tapLine: "tapForest",
    marker: "footprint",
    cardSide: "right",
    number: 1,
    introLine: "introForest",
    lockedLine: "mapStart",
    objective: "Find out how the things we do online leave footprints.",
    topics: ["What is a digital footprint?", "Footprints we make and footprints we leave", "Online traces"],
  },
  "privacy-castle": {
    theme: "A castle with magic shields",
    mood: "happy",
    tapLine: "tapCastle",
    marker: "shield",
    cardSide: "left",
    number: 2,
    introLine: "introCastle",
    lockedLine: "lockedCastle",
    objective: "Learn what to keep private and what is OK to share.",
    topics: ["Private or public?", "Sharing too much", "Keeping my information safe"],
  },
  "password-mountain": {
    theme: "A snowy mountain fortress",
    mood: "thinking",
    tapLine: "tapMountain",
    marker: "lock",
    cardSide: "right",
    number: 3,
    introLine: "introMountain",
    lockedLine: "lockedMountain",
    objective: "Learn how to make strong passwords and keep them secret.",
    topics: ["Strong or weak?", "Keeping passwords safe", "A different password for each place"],
  },
  "cyber-hero-island": {
    theme: "A bright island of the future",
    mood: "celebrating",
    tapLine: "tapIsland",
    marker: "star",
    cardSide: "left",
    number: 4,
    introLine: "introIsland",
    lockedLine: "lockedIsland",
    objective: "Learn how to leave a kind, positive footprint online.",
    topics: ["Kind footprints", "My online reputation", "Smart choices online"],
  },
};

export const worldNumber = (id: WorldId): string => String(WORLD_CONTENT[id].number).padStart(2, "0");
