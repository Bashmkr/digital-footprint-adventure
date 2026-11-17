/** Input rules for the student join screen. */

/** Room codes are 6 digits so they can be typed on the number keypad (decision 3). */
export const ROOM_CODE_LENGTH = 6;
export const NICKNAME_MAX = 12;

/** Digits only, trimmed to the code length (also cleans pasted text like "482 913"). */
export function cleanRoomCode(value: string): string {
  return value.replace(/\D/g, "").slice(0, ROOM_CODE_LENGTH);
}

export function isRoomCodeValid(code: string): boolean {
  return new RegExp(`^\\d{${ROOM_CODE_LENGTH}}$`).test(code);
}

/** "482913" → "482 913" for easy reading. */
export function formatRoomCode(code: string): string {
  return code.length > 3 ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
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
