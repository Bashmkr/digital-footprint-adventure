/** Input rules for the student join screen (design system §7.9). */

export const ROOM_CODE_LENGTH = 6;
export const NICKNAME_MAX = 12;

/** Upper-case letters and digits only, trimmed to the code length. */
export function cleanRoomCode(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, ROOM_CODE_LENGTH);
}

export function isRoomCodeValid(code: string): boolean {
  return code.length === ROOM_CODE_LENGTH;
}

/** Letters (any alphabet), spaces, hyphens and apostrophes; no leading spaces. */
export function cleanNickname(value: string): string {
  return value
    .replace(/[^\p{L}\p{M} '\-]/gu, "")
    .replace(/^\s+/, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, NICKNAME_MAX);
}

export function isNicknameValid(name: string): boolean {
  return name.trim().length >= 1;
}
