import type { WorldId } from "../assets";
import { FOOTPRINT_FOREST } from "./footprintForest";
import type { WorldMissions } from "./types";

/** Worlds whose missions are built. The others still show "coming soon". */
export const WORLD_MISSIONS: Partial<Record<WorldId, WorldMissions>> = {
  "footprint-forest": FOOTPRINT_FOREST,
};
