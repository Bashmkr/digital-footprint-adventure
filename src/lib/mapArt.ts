import type { WorldId } from "./assets";

/**
 * The island map ARTWORK and where things sit on it. This is the only file that knows
 * about the picture: to swap the map art later, replace the image files and update
 * the numbers below. The map logic (locks, stars, Digi, taps) never changes.
 *
 * Every position is a percentage of the picture (x from the left, y from the top),
 * so all overlays stay on their island at any screen size.
 */

export type Point = { x: number; y: number };

export type IslandArt = {
  world: WorldId;
  /** Island bounding box on the picture: left, top, width, height (%). */
  box: { x: number; y: number; w: number; h: number };
  /** Island-shaped alpha mask, cropped to `box` (used for the lift, glow and locked look). */
  mask: string;
  /** Tap area outline, as a CSS polygon relative to `box`. */
  hit: string;
  /** Name plaque position; `align` says which edge of the plaque sits on x (default: centre). */
  label: Point & { align?: "left" | "center" | "right" };
  /** Where the lock / finished badge sits (centre). */
  badge: Point;
  /** Where Digi stands when this is the current island (his feet). */
  digi: Point;
  /** Digi's dialogue box when he is here: anchor corner position and tail side. */
  bubble: { x: number; y: number; anchor: "top-left" | "top-right" | "bottom-left"; tail: "left" | "right" | "bottom" };
};

export const MAP_ART = {
  /** Original upload: "World Map/digital-footprint-world-map.png" (1672×941), kept untouched. */
  width: 1672,
  height: 941,
  src: "/assets/map/world-map-1672.webp",
  srcSet: "/assets/map/world-map-640.webp 640w, /assets/map/world-map-1280.webp 1280w, /assets/map/world-map-1672.webp 1672w",
  fallback: "/assets/map/world-map-1672.jpg",
  alt: "Map of four islands in a blue sea: Footprint Forest, Privacy Castle, Password Mountain and Cyber Hero Island",

  islands: [
    {
      world: "footprint-forest",
      box: { x: 1.26, y: 41.13, w: 38.88, h: 45.8 },
      mask: "/assets/map/masks/footprint-forest.png",
      hit: "92.8% 52.3%, 98.5% 62.5%, 98.4% 73%, 93% 81%, 85% 85.4%, 74.3% 83.9%, 71.1% 88.7%, 67.2% 92%, 63.1% 94.4%, 59.3% 97.3%, 54.9% 97.1%, 51.1% 99.6%, 46.9% 96.3%, 43% 97.8%, 40% 91.2%, 36.1% 91.7%, 31.9% 91.6%, 28.2% 89.1%, 22.4% 89.3%, 17.6% 86.2%, 13.9% 81%, 9.4% 75.7%, 1.2% 70.7%, 1.8% 61.2%, 1.4% 52.3%, 3.3% 43.6%, 3.5% 34.7%, 8.3% 28.1%, 9.4% 19.5%, 14.2% 14.4%, 18.2% 8.9%, 23% 5.1%, 29.4% 6.4%, 34.9% 8.5%, 38.9% 7%, 42.5% 1.6%, 46.9% 0.3%, 51.3% 2.1%, 54.9% 7.4%, 58.5% 10.2%, 62.5% 11.7%, 65.5% 15.8%, 67.2% 21.7%, 70.6% 24.9%, 72.8% 29.7%, 77.1% 33.4%, 80.8% 38.6%, 91.5% 43.4%",
      label: { x: 19, y: 89 },
      badge: { x: 17, y: 60 },
      digi: { x: 36.5, y: 77 },
      bubble: { x: 41, y: 46, anchor: "top-left", tail: "left" },
    },
    {
      world: "privacy-castle",
      box: { x: 26.67, y: 4.57, w: 30.86, h: 40.7 },
      mask: "/assets/map/masks/privacy-castle.png",
      hit: "95% 55.1%, 94.6% 62.8%, 98.7% 72.3%, 96.3% 80.3%, 88.8% 84.4%, 82.5% 87.5%, 76.9% 89.8%, 75% 97%, 67.8% 94%, 65% 100%, 58.7% 92.9%, 54.6% 89.8%, 51.2% 90.6%, 47.6% 91.4%, 44% 90.9%, 40.8% 88.9%, 36% 90.4%, 29.9% 92.4%, 25.1% 90.2%, 22.9% 84.4%, 15.6% 82.8%, 7.1% 79.7%, 0.2% 73.5%, 3.5% 63.6%, 3.9% 55.1%, 7% 47.3%, 11.5% 40.8%, 15.7% 35.3%, 18.3% 29.5%, 21.3% 24.3%, 28.7% 24.8%, 30.6% 19.1%, 37.4% 23%, 38.6% 14.1%, 41.4% 6.2%, 47.5% 17.8%, 51.2% 10.2%, 56.4% 1.8%, 59.9% 11.2%, 62.7% 17.5%, 65.5% 21.7%, 72.4% 17.8%, 74.7% 23.4%, 80.1% 25.2%, 85.4% 28.5%, 87.7% 34.7%, 92.7% 40.1%, 90.4% 48.2%",
      label: { x: 21, y: 8 },
      badge: { x: 42.5, y: 22 },
      digi: { x: 52.5, y: 42 },
      bubble: { x: 57.5, y: 15, anchor: "top-left", tail: "left" },
    },
    {
      world: "password-mountain",
      box: { x: 69.38, y: 14.35, w: 28.71, h: 35.92 },
      mask: "/assets/map/masks/password-mountain.png",
      hit: "91.1% 59.8%, 93.2% 67.8%, 98.6% 78.2%, 94.5% 85.8%, 86.7% 89.7%, 80% 92.2%, 77.7% 98.7%, 69.8% 95.9%, 66.5% 99.8%, 60.6% 95.3%, 56.5% 92.9%, 53.9% 99.1%, 50.3% 98.2%, 46.8% 96.7%, 43.2% 97.5%, 39.3% 97.5%, 35.3% 96.7%, 33.8% 90.3%, 28.2% 91.2%, 26.5% 85.7%, 16.4% 87.6%, 9.9% 83.6%, 2% 78.2%, 3.6% 68.5%, 1.9% 59.8%, 14.3% 53.1%, 16.9% 47.1%, 20.2% 42.1%, 22.8% 37.3%, 23.8% 31%, 26.4% 25.9%, 27.4% 17.5%, 36.3% 25.5%, 36.6% 12.8%, 39.3% 1.5%, 45.5% 8.7%, 50.3% 14.8%, 53.7% 22.8%, 59% 13.5%, 63.5% 14.4%, 66.3% 20.3%, 69% 25%, 70.6% 30.9%, 76.1% 31.7%, 78.8% 36.4%, 83.4% 40.3%, 85.7% 46.3%, 87.4% 52.8%",
      label: { x: 97.5, y: 9, align: "right" },
      badge: { x: 84, y: 31 },
      digi: { x: 70.5, y: 47 },
      bubble: { x: 66.5, y: 33, anchor: "top-right", tail: "right" },
    },
    {
      world: "cyber-hero-island",
      box: { x: 47.67, y: 48.78, w: 41.15, h: 43.89 },
      mask: "/assets/map/masks/cyber-hero-island.png",
      hit: "94.6% 60.9%, 97.7% 71.1%, 98.7% 82.1%, 91% 88.4%, 83.5% 91.9%, 78.5% 95.7%, 73.7% 98.3%, 67.9% 97%, 63.9% 97.4%, 60.4% 97.6%, 57% 96.5%, 54.2% 97.4%, 51.3% 97.7%, 48.4% 97.4%, 45.6% 96.5%, 43% 94%, 39.9% 93.6%, 33.6% 99.3%, 32% 93.1%, 25.4% 93.9%, 21.3% 89.7%, 13.9% 86.7%, 3% 82.5%, 0.8% 72%, 4.5% 60.9%, 10.6% 52%, 19% 46.5%, 22% 40.7%, 20.6% 31.4%, 23.6% 25.6%, 29.1% 23.9%, 36.8% 29.4%, 38.6% 24.4%, 40.5% 17.5%, 43.4% 11.8%, 48.6% 26.8%, 51.3% 7.2%, 55.8% 3.3%, 59.8% 8.1%, 60.4% 24.2%, 63.6% 25.3%, 71.6% 16.7%, 74.5% 22.2%, 75.5% 30%, 81.5% 31.9%, 86.7% 36.5%, 87.5% 44.8%, 91.3% 52.1%",
      label: { x: 74, y: 94 },
      badge: { x: 69, y: 64 },
      digi: { x: 50.5, y: 89 },
      bubble: { x: 38, y: 61, anchor: "bottom-left", tail: "bottom" },
    },
  ] satisfies IslandArt[],

  /**
   * The footprint trail painted on the map, one list per crossing
   * (island 1 → 2, 2 → 3, 3 → 4). Finished crossings light up step by step.
   */
  trail: [
    [{ x: 32.3, y: 52.4 }, { x: 35.9, y: 48.7 }, { x: 40, y: 44.6 }, { x: 42, y: 42.4 }],
    [{ x: 59.8, y: 29.5 }, { x: 64, y: 28 }, { x: 68.2, y: 30.8 }],
    [{ x: 90, y: 54 }, { x: 89.1, y: 60.6 }, { x: 85.8, y: 66.4 }],
  ] as Point[][],

  /** Little sun glints on open water (gentle twinkle). */
  glints: [
    { x: 8, y: 40 }, { x: 24, y: 36 }, { x: 47, y: 55 }, { x: 62, y: 44 }, { x: 64, y: 12 }, { x: 93, y: 72 }, { x: 33, y: 96 }, { x: 90, y: 4 },
  ] as Point[],
} as const;
