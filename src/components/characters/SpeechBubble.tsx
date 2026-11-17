import { SpeakerButton } from "@/components/ui/SpeakerButton";
import { DIGI_LINES, type DigiLineId } from "@/lib/digiLines";
import styles from "./SpeechBubble.module.css";

type SpeechBubbleProps = {
  /** Which of Digi's script lines to show (always visible as text). */
  line: DigiLineId;
  /** Which side the tail points to (toward Digi). */
  tail?: "left" | "right" | "bottom" | "none";
  /** Optional name tag on the bubble, e.g. "Digi". */
  speaker?: string;
  className?: string;
};

/**
 * Digi's speech bubble (design system §10.6). The text is always shown;
 * a speaker button appears only when the line has a recorded clip.
 */
export function SpeechBubble({ line, tail = "left", speaker, className }: SpeechBubbleProps) {
  return (
    <div className={[styles.bubble, styles[tail], speaker ? styles.named : "", className ?? ""].join(" ")} aria-live="polite">
      {speaker && <span className={styles.nameTag}>{speaker}</span>}
      <p key={line} className={styles.text}>
        {DIGI_LINES[line].text}
      </p>
      <SpeakerButton line={line} />
    </div>
  );
}
