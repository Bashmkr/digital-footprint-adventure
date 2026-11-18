"use client";

import { useSound } from "@/lib/sound";
import { Icon } from "./Icon";
import styles from "./SoundToggle.module.css";

/** Sound on/off for the header (UI sounds and Digi's voice). Remembered for the tab. */
export function SoundToggle() {
  const { enabled, setEnabled, play } = useSound();
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => {
        if (!enabled) play("press");
        setEnabled(!enabled);
      }}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn sound off" : "Turn sound on"}
    >
      <Icon name={enabled ? "speaker" : "soundOff"} size={30} />
    </button>
  );
}
