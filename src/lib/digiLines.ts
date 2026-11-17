/**
 * Digi's script (student experience plan §2, plus 2 lobby lines). Every line is always shown as
 * text; audio is optional. To add Digi's recorded voice later:
 *   1. Save each clip as public/audio/digi/<file> (MP3, under ~60 KB).
 *   2. Add its id to RECORDED_LINES below.
 * Speaker buttons and the sound toggle appear automatically once clips exist.
 */

export type DigiLineId =
  | "welcome"
  | "lockedWorld"
  | "keypad"
  | "fromLink"
  | "name"
  | "explorer"
  | "wrongLink"
  | "lobbyIn"
  | "tapHello"
  | "tapHappy"
  | "tapReady"
  | "starTap"
  | "tapWonder"
  | "explorerTap";

/**
 * Digi's expression states. Each one shows an approved squirrel pose plus a
 * small motion (see DigiMood.module.css and MOOD_POSE in lib/digiMood.ts).
 */
export type DigiMood = "happy" | "excited" | "thinking" | "waiting" | "encouraging" | "celebrating";

type DigiLine = { text: string; file: string; mood: DigiMood };

export const DIGI_LINES: Record<DigiLineId, DigiLine> = {
  welcome: { text: "Hi, Cyber Explorer! Please help me find 4 Cyber Stars!", file: "01-welcome.mp3", mood: "happy" },
  lockedWorld: { text: "That world is locked. Let's join first!", file: "02-locked-world.mp3", mood: "thinking" },
  keypad: { text: "Type the numbers your teacher shows you.", file: "03-keypad.mp3", mood: "encouraging" },
  fromLink: { text: "You found the room! What is your name?", file: "04-from-link.mp3", mood: "excited" },
  name: { text: "What is your name?", file: "05-name.mp3", mood: "happy" },
  explorer: { text: "Pick your explorer!", file: "06-explorer.mp3", mood: "excited" },
  wrongLink: { text: "Let's type the room code together.", file: "07-wrong-link.mp3", mood: "encouraging" },
  lobbyIn: { text: "Yay! You're in! Your teacher will start soon.", file: "08-lobby-in.mp3", mood: "excited" },
  tapHello: { text: "Hi there, explorer!", file: "09-tap-hello.mp3", mood: "happy" },
  tapHappy: { text: "I'm so happy you're here!", file: "10-tap-happy.mp3", mood: "happy" },
  tapReady: { text: "Ready for an adventure?", file: "11-tap-ready.mp3", mood: "excited" },
  starTap: { text: "We'll find the stars together!", file: "12-star-tap.mp3", mood: "excited" },
  tapWonder: { text: "Hmm... where could the stars be?", file: "13-tap-wonder.mp3", mood: "thinking" },
  explorerTap: { text: "What a great explorer!", file: "14-explorer-tap.mp3", mood: "happy" },
};

/** Lines whose MP3 file has been added. Empty until Digi's voice is recorded. */
export const RECORDED_LINES: ReadonlySet<DigiLineId> = new Set<DigiLineId>([]);

/** Lines Digi says, in turn, when tapped in the lobby. */
export const DIGI_TAP_LINES: readonly DigiLineId[] = ["tapHello", "tapHappy", "tapWonder", "tapReady"];

export function clipFor(id: DigiLineId): string | null {
  return RECORDED_LINES.has(id) ? `/audio/digi/${DIGI_LINES[id].file}` : null;
}

export const hasRecordedVoice = (): boolean => RECORDED_LINES.size > 0;
