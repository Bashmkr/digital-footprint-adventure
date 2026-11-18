"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { clipFor, type DigiLineId } from "./digiLines";
import { playSfx, type SfxId } from "./sfx";

/**
 * Sound for the whole game: Digi's recorded lines (decisions Q7 and 6: recorded
 * clips only, never browser text-to-speech) and short UI sounds (lib/sfx.ts).
 * One on/off switch covers both and is remembered for the browser tab.
 * Browsers only allow audio after the first tap, so nothing plays by itself
 * before the child has interacted with the page.
 */

type SoundContextValue = {
  enabled: boolean;
  setEnabled: (on: boolean) => void;
  /** Play Digi's recorded line if it exists and sound is on. Returns true if it started. */
  say: (id: DigiLineId) => boolean;
  /** Play a short UI sound (taps, locks, stars) if sound is on. */
  play: (id: SfxId) => void;
  stop: () => void;
};

const STORAGE_KEY = "dfa.sound";
const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = useState(true);
  const current = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (window.sessionStorage.getItem(STORAGE_KEY) === "off") setEnabledState(false);
    } catch {
      // Storage blocked: keep the default.
    }
  }, []);

  const stop = useCallback(() => {
    current.current?.pause();
    current.current = null;
  }, []);

  const setEnabled = useCallback(
    (on: boolean) => {
      setEnabledState(on);
      if (!on) stop();
      try {
        window.sessionStorage.setItem(STORAGE_KEY, on ? "on" : "off");
      } catch {
        // Ignore.
      }
    },
    [stop],
  );

  const say = useCallback(
    (id: DigiLineId) => {
      const src = clipFor(id);
      if (!src || !enabled) return false;
      stop();
      const audio = new Audio(src);
      current.current = audio;
      audio.play().catch(() => {
        // Blocked before the first tap, or the file is missing: text is still on screen.
      });
      return true;
    },
    [enabled, stop],
  );

  const play = useCallback(
    (id: SfxId) => {
      if (enabled) playSfx(id);
    },
    [enabled],
  );

  useEffect(() => stop, [stop]);

  const value = useMemo(() => ({ enabled, setEnabled, say, play, stop }), [enabled, setEnabled, say, play, stop]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <SoundProvider>");
  return ctx;
}
