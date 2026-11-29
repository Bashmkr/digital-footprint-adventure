"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getAvatar, type AvatarId } from "./assets";
import { store } from "./storage";
import { isRoomCodeValid } from "./validation";

/**
 * The student's join details, saved on this device (localStorage) until they Leave.
 * Nothing is sent to a server or database.
 */
export type Player = {
  roomCode: string;
  nickname: string;
  avatarId: AvatarId;
  /** Live class mode: this student's place in the teacher's room (id + secret key). */
  live?: { id: string; key: string };
};

type PlayerContextValue = {
  player: Player | null;
  /** False until saved data has been read on the client. */
  ready: boolean;
  join: (player: Player) => void;
  leave: () => void;
};

const STORAGE_KEY = "dfa.player";

const PlayerContext = createContext<PlayerContextValue | null>(null);

function readStoredPlayer(): Player | null {
  try {
    const raw = store.get(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Player>;
    if (parsed.roomCode && isRoomCodeValid(parsed.roomCode) && parsed.nickname && getAvatar(parsed.avatarId)) {
      return parsed as Player;
    }
  } catch {
    // Storage can be blocked (private mode); the game still works for this page view.
  }
  return null;
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayer] = useState<Player | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Read once after hydration so server and client render the same first frame.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlayer(readStoredPlayer());
    setReady(true);
  }, []);

  const join = useCallback((next: Player) => {
    setPlayer(next);
    store.set(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const leave = useCallback(() => {
    setPlayer(null);
    store.remove(STORAGE_KEY);
  }, []);

  const value = useMemo(() => ({ player, ready, join, leave }), [player, ready, join, leave]);
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}
