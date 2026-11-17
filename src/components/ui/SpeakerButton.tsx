"use client";

import { clipFor, type DigiLineId } from "@/lib/digiLines";
import { useSound } from "@/lib/sound";
import { Icon } from "./Icon";
import styles from "./SpeakerButton.module.css";

type SpeakerButtonProps = {
  /** Which of Digi's recorded lines to play. */
  line: DigiLineId;
  label?: string;
  className?: string;
};

/**
 * Optional read-aloud button (design system §7.14) playing Digi's recorded
 * voice. Hidden when the clip has not been recorded yet or sound is off;
 * the text is always visible next to it.
 */
export function SpeakerButton({ line, label = "Hear Digi", className }: SpeakerButtonProps) {
  const { enabled, say } = useSound();
  if (!clipFor(line) || !enabled) return null;

  return (
    <button type="button" className={[styles.speaker, className ?? ""].join(" ")} onClick={() => say(line)} aria-label={label}>
      <Icon name="speaker" size={32} />
    </button>
  );
}
