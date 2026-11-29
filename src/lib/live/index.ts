import { DemoLive } from "./demo";
import { SupabaseLive } from "./supabase";
import type { LiveBackend } from "./types";

export * from "./types";

/**
 * Live class mode is on when the Supabase settings are present
 * (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY), or in demo
 * mode for testing (NEXT_PUBLIC_LIVE_DEMO=1). Without them the game works
 * on its own, as before: students start the adventure themselves.
 */
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const DEMO = process.env.NEXT_PUBLIC_LIVE_DEMO === "1";

export const LIVE_ENABLED = Boolean((URL && ANON) || DEMO);

let backend: LiveBackend | null = null;

export function live(): LiveBackend | null {
  if (!LIVE_ENABLED || typeof window === "undefined") return null;
  if (!backend) backend = URL && ANON ? new SupabaseLive(URL, ANON) : new DemoLive();
  return backend;
}
