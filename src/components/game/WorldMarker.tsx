import type { WorldMarkerKind } from "@/lib/worldContent";
import { CyberStar } from "./CyberStar";
import { LockBadge } from "./LockBadge";

/**
 * Small themed marker for each world (topics list): a footprint for the forest,
 * a shield for the castle, a padlock for the mountain and a star for the island.
 * Custom SVG in the brand colours (design system §7.17).
 */
export function WorldMarker({ kind, size = 28 }: { kind: WorldMarkerKind; size?: number }) {
  if (kind === "lock") return <LockBadge size={size} />;
  if (kind === "star") return <CyberStar size={size} />;
  if (kind === "shield") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 4 41 10v12c0 12-8 20-17 24C15 42 7 34 7 22V10L24 4z" fill="#844FC7" stroke="#073D4B" strokeWidth="3" strokeLinejoin="round" />
        <path d="M24 9 36 13.5V22c0 8.5-5.4 14.6-12 17.8V9z" fill="#FFFFFF" opacity="0.25" />
        <path d="m17 24 5 5 9-10" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#02D576" stroke="#073D4B" strokeWidth="3" />
      <g fill="#073D4B">
        <path d="M20 22c3-1.6 8.5-.8 10 3.8 2.2 6.8.8 13-5 14.4-5.2 1.3-8-2.8-8-8.8 0-5 .2-8.2 3-9.4z" />
        <circle cx="18.5" cy="15.5" r="2.8" />
        <circle cx="24.5" cy="13" r="2.5" />
        <circle cx="30" cy="15.2" r="2.3" />
        <circle cx="33.6" cy="19.6" r="2" />
      </g>
    </svg>
  );
}
