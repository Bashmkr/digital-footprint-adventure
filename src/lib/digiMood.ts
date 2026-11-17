import { DIGI, type DigiPose } from "./assets";
import type { DigiMood } from "./digiLines";

/**
 * Which approved pose each expression uses. Encouraging and Celebrating use
 * Happy and Excited until dedicated artwork is supplied: add the files to
 * /assets/characters/digi/, register them in DIGI.poses, and change the line here.
 */
export const MOOD_POSE: Record<DigiMood, DigiPose> = {
  happy: "happy",
  excited: "excited",
  thinking: "thinking",
  waiting: "standing",
  encouraging: "happy",
  celebrating: "excited",
};

export const digiPoseFor = (mood: DigiMood | undefined) => DIGI.poses[mood ? MOOD_POSE[mood] : "standing"];

let preloaded = false;
/** Warm the browser cache so switching expressions never flashes. */
export function preloadDigiPoses() {
  if (preloaded || typeof window === "undefined") return;
  preloaded = true;
  for (const pose of Object.values(DIGI.poses)) {
    const img = new Image();
    img.src = window.devicePixelRatio > 1.5 ? pose.large : pose.small;
  }
}
