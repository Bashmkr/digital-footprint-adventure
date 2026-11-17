"use client";

import { hasRecordedVoice } from "@/lib/digiLines";
import { useSound } from "@/lib/sound";
import { Icon } from "./Icon";
import styles from "./SoundToggle.module.css";

/** Sound on/off for the header. Shown only once recorded clips exist. */
export function SoundToggle() {
  const { enabled, setEnabled } = useSound();
  if (!hasRecordedVoice()) return null;
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => setEnabled(!enabled)}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn sound off" : "Turn sound on"}
    >
      <Icon name={enabled ? "speaker" : "soundOff"} size={30} />
    </button>
  );
}
