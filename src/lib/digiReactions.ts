import type { DigiLineId, DigiMood } from "./digiLines";

/**
 * Digi's reactions to game events, in one place so every screen (and the
 * missions in the next phase) reacts the same way. Each reaction is a line
 * (always shown as text, audio optional) and the expression it uses.
 *
 *   worldUnlocked → Happy       starEarned → Excited
 *   challenge     → Thinking    wrongAnswer → Encouraging (supportive)
 */
export type DigiEvent = "worldUnlocked" | "starEarned" | "allStars" | "challenge" | "wrongAnswer" | "locked";

export type DigiReaction = { line: DigiLineId; mood: DigiMood };

export const DIGI_REACTIONS: Record<Exclude<DigiEvent, "locked">, DigiReaction> = {
  worldUnlocked: { line: "mapNext", mood: "happy" },
  starEarned: { line: "starEarned", mood: "excited" },
  allStars: { line: "mapAllDone", mood: "celebrating" },
  challenge: { line: "thinkTogether", mood: "thinking" },
  wrongAnswer: { line: "tryAgain", mood: "encouraging" },
};

/** A locked world uses that world's own hint line, always with the Thinking pose. */
export const lockedReaction = (line: DigiLineId): DigiReaction => ({ line, mood: "thinking" });
