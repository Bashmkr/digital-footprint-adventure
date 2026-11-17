import { isRoomCodeValid } from "./validation";

/**
 * Room links (decision 3). A QR code in the future teacher dashboard should
 * encode exactly the URL from buildRoomLink(), e.g.
 *   https://<your-site>/join?room=482913
 * Opening it fills in the room code; the student still types a name and picks an explorer.
 */

export const ROOM_PARAM = "room";

export function buildRoomLink(code: string, origin: string): string {
  const url = new URL("/join", origin);
  url.searchParams.set(ROOM_PARAM, code);
  return url.toString();
}

export type RoomFromLink =
  | { kind: "none" }
  | { kind: "valid"; code: string }
  | { kind: "invalid" };

/** Reads ?room= from the Join page URL. Spaces and dashes are tolerated ("482-913"). */
export function readRoomParam(value: string | null): RoomFromLink {
  if (value === null || value.trim() === "") return { kind: "none" };
  const code = value.replace(/[\s-]/g, "");
  return isRoomCodeValid(code) ? { kind: "valid", code } : { kind: "invalid" };
}
