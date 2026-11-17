import type { Avatar } from "@/lib/assets";
import styles from "./AvatarHeadshot.module.css";

type Props = {
  avatar: Avatar;
  size?: number;
  className?: string;
};

/**
 * Circular headshot cropped in the browser from the approved avatar (§10.2).
 * No separate headshot files are created.
 */
export function AvatarHeadshot({ avatar, size = 64, className }: Props) {
  return (
    <span
      className={[styles.headshot, className ?? ""].join(" ")}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${avatar.image.small})`,
        backgroundPosition: avatar.headshot,
      }}
      aria-hidden="true"
    />
  );
}
