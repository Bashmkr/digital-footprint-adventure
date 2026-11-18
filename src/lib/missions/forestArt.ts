import type { WorldScene } from "./types";

/**
 * Every World 01 illustration in one place (asset integration plan, 18 Nov 2026).
 * Originals: /mnt/project-files/World 01 Assets/<group>/ (untouched).
 * Web copies: public/assets/worlds/footprint-forest/<group>/.
 * A picture that has not arrived yet is simply absent; the game then keeps its current look.
 */
const BASE = "/assets/worlds/footprint-forest";

const scene = (name: string, position: string, width: number): WorldScene => ({
  src: `${BASE}/environments/${name}-${width}.webp`,
  srcSet: `${BASE}/environments/${name}-640.webp 640w, ${BASE}/environments/${name}-1366.webp 1366w, ${BASE}/environments/${name}-${width}.webp ${width}w`,
  position,
});

export const FOREST_ART = {
  scenes: {
    /** Story and Missions 1–3 (ff-bg-exploration, 1672×941 as supplied). */
    play: scene("ff-bg-exploration", "42% 62%", 1672),
    /** Final Challenge (ff-bg-ancient-tree): not supplied yet. */
    final: scene("ff-bg-ancient-tree", "50% 55%", 1672) as WorldScene | undefined,
    /** Reward and next choice (ff-bg-restored): not supplied yet. */
    restored: undefined as WorldScene | undefined,
  },
};
