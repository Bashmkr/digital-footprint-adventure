"use client";

import { useEffect, useState } from "react";

const KEY = "dfa.preview";

/**
 * Teacher/tester preview mode, turned on by adding ?preview=1 to any link
 * (and off with ?preview=0). It stays on for this browser tab only.
 * It shows test-only buttons, such as "Finish mission (preview)", so the map's
 * progress can be checked before the real missions and the backend exist.
 */
export function usePreview(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let value = false;
    try {
      const param = new URLSearchParams(window.location.search).get("preview");
      if (param === "1") window.sessionStorage.setItem(KEY, "1");
      if (param === "0") window.sessionStorage.removeItem(KEY);
      value = window.sessionStorage.getItem(KEY) === "1";
    } catch {
      value = new URLSearchParams(window.location.search).get("preview") === "1";
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(value);
  }, []);
  return on;
}
