import { SpeakerButton } from "@/components/ui/SpeakerButton";
import { DIGI_LINES, type DigiLineId } from "@/lib/digiLines";
import { DigiHeadshot } from "./DigiHeadshot";
import styles from "./SpeechBubble.module.css";

type SpeechBubbleProps = {
  /** Which of Digi's script lines to show (always visible as text). */
  line: DigiLineId;
  /** Which side the tail points to (toward Digi). */
  tail?: "left" | "right" | "bottom" | "none";
  /** Optional name tag on the bubble, e.g. "Digi". */
  speaker?: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Digi's dialogue panel (design system §10.6, v2.2): a warm paper panel with
 * Digi's nameplate and portrait, like a game conversation box. The text is always shown;
 * a speaker button appears only when the line has a recorded clip.
 */
export function SpeechBubble({ line, tail = "left", speaker, className, style }: SpeechBubbleProps) {
  return (
    <div className={[styles.bubble, styles[tail], speaker ? styles.named : "", className ?? ""].join(" ")} aria-live="polite" style={style}>
      {speaker && (
        <span className={styles.nameTag}>
          {speaker === "Digi" && (
            <span className={styles.portrait}>
              <DigiHeadshot size={44} />
            </span>
          )}
          {speaker}
        </span>
      )}
      <p key={line} className={styles.text}>
        {DIGI_LINES[line].text}
      </p>
      <SpeakerButton line={line} />
    </div>
  );
}
