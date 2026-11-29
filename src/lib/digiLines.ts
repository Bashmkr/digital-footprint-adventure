/**
 * Digi's script (student experience plan §2, plus 2 lobby lines). Every line is always shown as
 * text; audio is optional. To add Digi's recorded voice later:
 *   1. Save each clip as public/audio/digi/<file> (MP3, under ~60 KB).
 *   2. Add its id to RECORDED_LINES below.
 * Speaker buttons and the sound toggle appear automatically once clips exist.
 */

import { CASTLE_LINES, type CastleLineId } from "./missions/castleLines";
import { FOREST_LINES, type ForestLineId } from "./missions/forestLines";
import { ISLAND_LINES, type IslandLineId } from "./missions/islandLines";
import { MOUNTAIN_LINES, type MountainLineId } from "./missions/mountainLines";

export type DigiLineId =
  | "welcome"
  | "lockedWorld"
  | "keypad"
  | "fromLink"
  | "name"
  | "explorer"
  | "wrongLink"
  | "lobbyIn"
  | "lobbyWait"
  | "lobbyGo"
  | "teacherHi"
  | "tapHello"
  | "tapHappy"
  | "tapReady"
  | "starTap"
  | "tapWonder"
  | "explorerTap"
  | "mapStart"
  | "mapNext"
  | "mapAllDone"
  | "mapTap"
  | "lockedCastle"
  | "lockedMountain"
  | "lockedIsland"
  | "introForest"
  | "introCastle"
  | "introMountain"
  | "introIsland"
  | "missionSoon"
  | "starEarned"
  | "thinkTogether"
  | "tryAgain"
  | "tapForest"
  | "tapCastle"
  | "tapMountain"
  | "tapIsland"
  | ForestLineId
  | CastleLineId
  | MountainLineId
  | IslandLineId;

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
  lobbyIn: { text: "Yay! You're in! Tap Start Adventure when you're ready.", file: "08-lobby-in.mp3", mood: "excited" },
  lobbyWait: { text: "Yay! You're in! Your teacher will start the adventure soon.", file: "202-lobby-wait.mp3", mood: "excited" },
  lobbyGo: { text: "Your teacher started the adventure! Let's go!", file: "203-lobby-go.mp3", mood: "excited" },
  teacherHi: { text: "Hello, teacher! Make a room and show the code to your class.", file: "204-teacher-hi.mp3", mood: "happy" },
  tapHello: { text: "Hi there, explorer!", file: "09-tap-hello.mp3", mood: "happy" },
  tapHappy: { text: "I'm so happy you're here!", file: "10-tap-happy.mp3", mood: "happy" },
  tapReady: { text: "Ready for an adventure?", file: "11-tap-ready.mp3", mood: "excited" },
  starTap: { text: "We'll find the stars together!", file: "12-star-tap.mp3", mood: "excited" },
  tapWonder: { text: "Hmm... where could the stars be?", file: "13-tap-wonder.mp3", mood: "thinking" },
  explorerTap: { text: "What a great explorer!", file: "14-explorer-tap.mp3", mood: "happy" },
  mapStart: { text: "Tap Footprint Forest to start our adventure!", file: "15-map-start.mp3", mood: "excited" },
  mapNext: { text: "You did it! A new island is open!", file: "16-map-next.mp3", mood: "happy" },
  mapAllDone: { text: "You found all 4 Cyber Stars! You are a Cyber Hero!", file: "17-map-all-done.mp3", mood: "celebrating" },
  mapTap: { text: "Which island shall we visit?", file: "18-map-tap.mp3", mood: "happy" },
  lockedCastle: { text: "Finish Footprint Forest first. Then the castle opens!", file: "19-locked-castle.mp3", mood: "thinking" },
  lockedMountain: { text: "Finish Privacy Castle first. Then we can climb the mountain!", file: "20-locked-mountain.mp3", mood: "thinking" },
  lockedIsland: { text: "Finish Password Mountain first. Then we can sail to the island!", file: "21-locked-island.mp3", mood: "thinking" },
  introForest: { text: "Everything we do online leaves footprints. Let's find them!", file: "22-intro-forest.mp3", mood: "excited" },
  introCastle: { text: "This castle keeps secrets safe. Let's learn what to share!", file: "23-intro-castle.mp3", mood: "happy" },
  introMountain: { text: "A strong password is like a strong door. Let's make one!", file: "24-intro-mountain.mp3", mood: "thinking" },
  introIsland: { text: "Cyber Heroes leave kind footprints. Let's be heroes!", file: "25-intro-island.mp3", mood: "celebrating" },
  missionSoon: { text: "This mission is coming soon. Let's go back to the map!", file: "26-mission-soon.mp3", mood: "thinking" },
  starEarned: { text: "Hooray! You found a Cyber Star!", file: "27-star-earned.mp3", mood: "excited" },
  thinkTogether: { text: "Hmm... let's think about this together.", file: "28-think-together.mp3", mood: "thinking" },
  tryAgain: { text: "Good try! Let's look again. You can do it!", file: "29-try-again.mp3", mood: "encouraging" },
  tapForest: { text: "Look! Every step we take leaves a mark.", file: "30-tap-forest.mp3", mood: "happy" },
  tapCastle: { text: "Some things are just for me and my family.", file: "31-tap-castle.mp3", mood: "happy" },
  tapMountain: { text: "Shh! Passwords are secrets.", file: "32-tap-mountain.mp3", mood: "thinking" },
  tapIsland: { text: "Kind words make bright footprints!", file: "33-tap-island.mp3", mood: "excited" },
  ...FOREST_LINES,
  ...CASTLE_LINES,
  ...MOUNTAIN_LINES,
  ...ISLAND_LINES,
};

/** Lines whose MP3 file has been added. Empty until Digi's voice is recorded. */
export const RECORDED_LINES: ReadonlySet<DigiLineId> = new Set<DigiLineId>([]);

/** Lines Digi says, in turn, when tapped in the lobby. */
export const DIGI_TAP_LINES: readonly DigiLineId[] = ["tapHello", "tapHappy", "tapWonder", "tapReady"];

export function clipFor(id: DigiLineId): string | null {
  return RECORDED_LINES.has(id) ? `/audio/digi/${DIGI_LINES[id].file}` : null;
}

export const hasRecordedVoice = (): boolean => RECORDED_LINES.size > 0;
