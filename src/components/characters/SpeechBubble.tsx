import { SpeakerButton } from "@/components/ui/SpeakerButton";
import styles from "./SpeechBubble.module.css";

type SpeechBubbleProps = {
  /** Digi's message: one or two short sentences (design system §3.5). */
  text: string;
  /** Which side the tail points to (toward Digi). */
  tail?: "left" | "bottom";
  className?: string;
};

/** Digi's speech bubble with a read-aloud button (design system §10.6). */
export function SpeechBubble({ text, tail = "left", className }: SpeechBubbleProps) {
  return (
    <div className={[styles.bubble, styles[tail], className ?? ""].join(" ")}>
      <p className={styles.text}>{text}</p>
      <SpeakerButton text={text} label="Hear Digi" />
    </div>
  );
}
