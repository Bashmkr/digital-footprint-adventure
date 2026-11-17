import type { Avatar } from "@/lib/assets";
import { Icon } from "@/components/ui/Icon";
import { CharacterImage } from "./CharacterImage";
import styles from "./AvatarOption.module.css";

type AvatarOptionProps = {
  avatar: Avatar;
  selected: boolean;
  onSelect: (avatar: Avatar) => void;
  name: string;
};

/**
 * One choice in the avatar picker (design system §7.8).
 * A real radio input keeps it keyboard and screen-reader friendly.
 */
export function AvatarOption({ avatar, selected, onSelect, name }: AvatarOptionProps) {
  return (
    <label className={[styles.option, selected ? styles.selected : ""].join(" ")}>
      <input
        type="radio"
        name={name}
        value={avatar.id}
        checked={selected}
        onChange={() => onSelect(avatar)}
        className={styles.radio}
        aria-label={avatar.alt}
      />
      <span className={styles.panel}>
        <CharacterImage image={avatar.image} alt="" className={styles.img} sizes="(max-width: 900px) 40vw, 18vw" priority />
      </span>
      {selected && (
        <span className={styles.check} aria-hidden="true">
          <Icon name="check" size={32} />
        </span>
      )}
    </label>
  );
}
