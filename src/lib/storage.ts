/**
 * Saved game data on this device (localStorage), so stars and progress survive
 * a refresh, closing the tab and restarting the Chromebook or iPad.
 * Older versions saved in sessionStorage; those values are still read once.
 * If storage is blocked (some private modes), the game keeps working in memory.
 */
export const store = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore: state still lives in memory.
    }
  },
  remove(key: string) {
    try {
      window.localStorage.removeItem(key);
      window.sessionStorage.removeItem(key);
    } catch {
      // Ignore.
    }
  },
};

export function readJson<T>(key: string): T | null {
  const raw = store.get(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
