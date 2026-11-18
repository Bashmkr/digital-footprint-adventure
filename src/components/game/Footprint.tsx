/**
 * A single footprint (custom SVG in the brand colours). "glow" is the found,
 * magic footprint; "faint" is a footprint that has not been found yet.
 */
export function Footprint({ size = 40, state = "glow", flip = false, className }: { size?: number; state?: "glow" | "faint" | "dark"; flip?: boolean; className?: string }) {
  const fill = state === "glow" ? "#02D576" : state === "dark" ? "#073D4B" : "rgb(255 255 255 / 0.55)";
  const stroke = state === "faint" ? "rgb(7 61 75 / 0.35)" : "#073D4B";
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g fill={fill} stroke={stroke} strokeWidth="2.5">
        <path d="M24 18c7 0 10 6 9.5 13-.5 8-4.5 13-9.5 13s-9-5-9.5-13C14 24 17 18 24 18z" />
        <circle cx="14" cy="13" r="3.6" />
        <circle cx="20.5" cy="8.5" r="4" />
        <circle cx="28" cy="8.5" r="4" />
        <circle cx="34.5" cy="13" r="3.6" />
      </g>
    </svg>
  );
}
