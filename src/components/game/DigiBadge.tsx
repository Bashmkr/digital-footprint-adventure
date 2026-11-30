import { useId } from "react";
import { DIGI } from "@/lib/assets";

const FOOT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Game logo (chosen by the teacher on 30 Nov 2026): a round badge with Digi's
 * headshot on teal, a warm-yellow ring and a trail of little footprints around it.
 * Uses Digi's approved headshot artwork; the ring and footprints are custom SVG.
 */
export function DigiBadge({ size = 44, ring = "#FFFFFF", title }: { size?: number; ring?: string; title?: string }) {
  const clip = `${useId()}-badge`;
  return (
    <svg width={size} height={size} viewBox="0 0 250 250" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <circle cx="125" cy="125" r="118" fill="#FECC56" stroke={ring} strokeWidth="7" />
      <circle cx="125" cy="125" r="94" fill="#03656B" stroke="#073D4B" strokeWidth="6" />
      <clipPath id={clip}>
        <circle cx="125" cy="125" r="88" />
      </clipPath>
      <image href={DIGI.headshot.large} x="37" y="37" width="176" height="176" clipPath={`url(#${clip})`} />
      {FOOT_ANGLES.map((deg) => {
        const a = ((deg - 90) * Math.PI) / 180;
        return (
          <g key={deg} transform={`translate(${125 + 106 * Math.cos(a)} ${125 + 106 * Math.sin(a)}) rotate(${deg}) scale(0.3) translate(-24 -26)`} fill="#02D576" stroke="#073D4B" strokeWidth="4">
            <path d="M24 18c7 0 10 6 9.5 13-.5 8-4.5 13-9.5 13s-9-5-9.5-13C14 24 17 18 24 18z" />
            <circle cx="14" cy="13" r="3.6" />
            <circle cx="20.5" cy="8.5" r="4" />
            <circle cx="28" cy="8.5" r="4" />
            <circle cx="34.5" cy="13" r="3.6" />
          </g>
        );
      })}
    </svg>
  );
}
