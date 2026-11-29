import type { WorldId } from "../assets";
import { CYBER_HERO_ISLAND } from "./cyberHeroIsland";
import { FOOTPRINT_FOREST } from "./footprintForest";
import { PASSWORD_MOUNTAIN } from "./passwordMountain";
import { PRIVACY_CASTLE } from "./privacyCastle";
import type { WorldMissions } from "./types";

/** Every world's missions: story, 3 missions, a final challenge, then the reward. */
export const WORLD_MISSIONS: Record<WorldId, WorldMissions> = {
  "footprint-forest": FOOTPRINT_FOREST,
  "privacy-castle": PRIVACY_CASTLE,
  "password-mountain": PASSWORD_MOUNTAIN,
  "cyber-hero-island": CYBER_HERO_ISLAND,
};
