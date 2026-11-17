import type { Avatar } from "@/lib/assets";
import { AvatarHeadshot } from "./AvatarHeadshot";
import styles from "./PlayerBadge.module.css";

type Props = {
  avatar: Avatar;
  nickname: string;
};

/** Avatar headshot + nickname, shown throughout the game (design system §7.8, Q9). */
export function PlayerBadge({ avatar, nickname }: Props) {
  return (
    <div className={styles.badge}>
      <AvatarHeadshot avatar={avatar} size={56} />
      <span className={styles.name}>{nickname}</span>
    </div>
  );
}
