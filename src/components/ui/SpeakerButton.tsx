"use client";

import { useEffect, useState } from "react";
import { canSpeak, speak, stopSpeaking } from "@/lib/speech";
import { Icon } from "./Icon";
import styles from "./SpeakerButton.module.css";

type SpeakerButtonProps = {
  /** The exact words to read aloud. */
  text: string;
  /** Short accessible name, e.g. "Read the message aloud". */
  label?: string;
  className?: string;
};

/**
 * Optional read-aloud button (design system §7.14, decision Q7).
 * Tap to hear the text; tap again to stop. Hidden if the browser cannot speak.
 */
export function SpeakerButton({ text, label = "Read aloud", className }: SpeakerButtonProps) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(canSpeak());
    return () => stopSpeaking();
  }, []);

  if (!supported) return null;

  const toggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speak(text, () => setSpeaking(false));
  };

  return (
    <button
      type="button"
      className={[styles.speaker, speaking ? styles.speaking : "", className ?? ""].join(" ")}
      onClick={toggle}
      aria-label={speaking ? "Stop reading" : label}
      aria-pressed={speaking}
    >
      <Icon name={speaking ? "speaking" : "speaker"} size={32} />
    </button>
  );
}
