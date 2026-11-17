import { iconPaths, type IconName } from "./iconPaths";

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

/** Interface icon from the approved rounded icon set (design system §7.16). */
export function Icon({ name, size = 32, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
