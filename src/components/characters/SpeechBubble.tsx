import { SpeakerButton } from "@/components/ui/SpeakerButton";
import styles from "./SpeechBubble.module.css";

type SpeechBubbleProps = {
  /** Digi's message: one or two short sentences (design system §3.5). */
  text: string;
  /** Which side the tail points to (toward Digi). */
  tail?: "left" | "right" | "bottom";
  /** Optional name tag on the bubble, e.g. "Digi". */
  speaker?: string;
  className?: string;
};

/** Digi's speech bubble with a read-aloud button (design system §10.6). */
export function SpeechBubble({ text, tail = "left", speaker, className }: SpeechBubbleProps) {
  return (
    <div className={[styles.bubble, styles[tail], speaker ? styles.named : "", className ?? ""].join(" ")}>
      {speaker && <span className={styles.nameTag}>{speaker}</span>}
      <p className={styles.text}>{text}</p>
      <SpeakerButton text={text} label="Hear Digi" />
    </div>
  );
}
