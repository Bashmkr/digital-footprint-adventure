/** Custom padlock for locked worlds (game item, design system §8): yellow body, deep-teal shackle. */
export function LockBadge({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M15 22v-6a9 9 0 0 1 18 0v6"
        fill="none"
        stroke="#073D4B"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M15 22v-6a9 9 0 0 1 18 0v6"
        fill="none"
        stroke="#03656B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <rect x="7" y="20" width="34" height="25" rx="8" fill="#FECC56" stroke="#073D4B" strokeWidth="3" />
      <rect x="10" y="23" width="28" height="5" rx="2.5" fill="#FFFFFF" opacity="0.55" />
      <circle cx="24" cy="32" r="3.6" fill="#073D4B" />
      <rect x="22.2" y="33" width="3.6" height="7" rx="1.8" fill="#073D4B" />
    </svg>
  );
}
