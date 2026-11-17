/**
 * Game crest for the header: shield with a glowing footprint
 * (design system §7.17 shield + footprint, custom SVG).
 */
export function Emblem({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 100 110" aria-hidden="true">
      <path
        d="M50 5 88 18c3 1 5 4 5 7v25c0 27-18 46-41 55a5 5 0 0 1-4 0C25 96 7 77 7 50V25c0-3 2-6 5-7L50 5z"
        fill="#03656B"
        stroke="#073D4B"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M50 14 81 25v24c0 21-13 37-31 45V14z" fill="#024C51" opacity="0.6" />
      <path d="M50 14 19 25" stroke="#00CEFA" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <g fill="#00CEFA">
        <path d="M43 52c4-2 11-1 13 5 3 9 1 22-7 24-7 2-11-4-11-12 0-7 1-15 5-17z" />
        <circle cx="41" cy="42" r="4.2" />
        <circle cx="49" cy="38.5" r="3.6" />
        <circle cx="56" cy="39.5" r="3.2" />
        <circle cx="61.5" cy="43.5" r="2.8" />
        <circle cx="64" cy="49.5" r="2.4" />
      </g>
      <ellipse cx="36" cy="30" rx="10" ry="5" fill="#fff" opacity="0.35" transform="rotate(-20 36 30)" />
    </svg>
  );
}
