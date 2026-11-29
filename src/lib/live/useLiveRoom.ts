"use client";

import { useEffect, useState } from "react";
import { live } from "./index";
import type { LivePlayer, LiveRoom } from "./types";

/**
 * The live room and its players, kept up to date in real time.
 * `room` is undefined while loading and null when the room does not exist.
 */
export function useLiveRoom(code: string | null | undefined) {
  const [room, setRoom] = useState<LiveRoom | null | undefined>(undefined);
  const [players, setPlayers] = useState<LivePlayer[]>([]);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const server = live();
    if (!server || !code) return;
    let alive = true;
    let running = false;
    let again = false;
    const refresh = async () => {
      if (running) {
        again = true;
        return;
      }
      running = true;
      try {
        const [r, p] = await Promise.all([server.getRoom(code), server.listPlayers(code)]);
        if (!alive) return;
        setRoom(r);
        setPlayers(p);
        setOffline(false);
      } catch {
        if (alive) setOffline(true);
      } finally {
        running = false;
        if (again && alive) {
          again = false;
          void refresh();
        }
      }
    };
    void refresh();
    const stop = server.watch(code, () => void refresh());
    return () => {
      alive = false;
      stop();
    };
  }, [code]);

  return { room, players, offline };
}
