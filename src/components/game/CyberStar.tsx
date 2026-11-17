import { useId } from "react";

const STAR_POINTS = "50,7 62.3,36 93.7,38.8 70,59.5 77,90.2 50,74 23,90.2 30,59.5 6.3,38.8 37.7,36";

type CyberStarProps = {
  size?: number;
  /** "found" = glossy yellow star; "empty" = dashed slot still to find. */
  state?: "found" | "empty";
  className?: string;
  title?: string;
};

/**
 * Cyber Star (design system §7.17): custom SVG, rounded five-point star,
 * Warm Yellow with a Dark Teal outline, lower-half shade, gloss and a cyan core.
 */
export function CyberStar({ size = 32, state = "found", className, title }: CyberStarProps) {
  const id = useId();
  const clip = `${id}-clip`;

  if (state === "empty") {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
        {title && <title>{title}</title>}
        <polygon
          points={STAR_POINTS}
          fill="rgb(255 255 255 / 0.14)"
          stroke="rgb(255 255 255 / 0.7)"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeDasharray="9 7"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <defs>
        <clipPath id={clip}>
          <polygon points={STAR_POINTS} />
        </clipPath>
      </defs>
      <polygon points={STAR_POINTS} fill="#FECC56" />
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="58" width="100" height="42" fill="#E0A93A" opacity="0.75" />
        <ellipse cx="38" cy="30" rx="20" ry="11" fill="#fff" opacity="0.5" transform="rotate(-25 38 30)" />
      </g>
      <polygon points={STAR_POINTS} fill="none" stroke="#073D4B" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="50" cy="55" r="7" fill="#00CEFA" stroke="#073D4B" strokeWidth="3.5" />
    </svg>
  );
}
