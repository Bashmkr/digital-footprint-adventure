import type { DigiMood } from "../digiLines";

type Line = { text: string; file: string; mood: DigiMood };

/**
 * Digi's lines for World 01: Footprint Forest (files 34 onward, for recorded voice later).
 * Merged into DIGI_LINES, so every forest line works with SpeechBubble and say().
 */
export const FOREST_LINES = {
  forestStory: { text: "Oh no! The magic footprints have gone. Can you help me bring them back?", file: "34-forest-story.mp3", mood: "thinking" },

  // Mission 1: Footprint Detective
  detectIntro: { text: "We leave digital footprints when we go online. Find the 3 online things!", file: "35-detect-intro.mp3", mood: "thinking" },
  detectVideo: { text: "Yes! Watching a video is online. Footprint found!", file: "36-detect-video.mp3", mood: "happy" },
  detectPhoto: { text: "Yes! Posting a photo is online. Footprint found!", file: "37-detect-photo.mp3", mood: "happy" },
  detectComment: { text: "Yes! A comment on a video is online. Footprint found!", file: "38-detect-comment.mp3", mood: "happy" },
  detectFootball: { text: "Football is fun! But it is not online. Try another one.", file: "39-detect-football.mp3", mood: "encouraging" },
  detectApple: { text: "Yum! Eating an apple is not online. Try another one.", file: "40-detect-apple.mp3", mood: "encouraging" },
  detectToy: { text: "Toys are fun! But playing with a toy is not online.", file: "41-detect-toy.mp3", mood: "encouraging" },
  detectDone: { text: "You found all 3 digital footprints! Great detective work!", file: "42-detect-done.mp3", mood: "excited" },

  // Mission 2: Sort the Footprints
  sortIntro: { text: "Some footprints we make by choice. Some are saved for us. Let's sort them!", file: "43-sort-intro.mp3", mood: "thinking" },
  sortPhoto: { text: "Yes! You choose to post a photo. That is active.", file: "44-sort-photo.mp3", mood: "happy" },
  sortComment: { text: "Yes! You choose to write a comment. That is active.", file: "45-sort-comment.mp3", mood: "happy" },
  sortLike: { text: "Yes! You choose to tap Like. That is active.", file: "46-sort-like.mp3", mood: "happy" },
  sortVisit: { text: "Yes! The website saves your visit by itself. That is passive.", file: "47-sort-visit.mp3", mood: "happy" },
  sortRemember: { text: "Yes! The website remembers by itself. That is passive.", file: "48-sort-remember.mp3", mood: "happy" },
  sortLocation: { text: "Yes! The app collects it by itself. That is passive.", file: "49-sort-location.mp3", mood: "happy" },
  sortNotActive: { text: "Good try! Did you choose to do it? This one happens by itself.", file: "50-sort-not-active.mp3", mood: "encouraging" },
  sortNotPassive: { text: "Good try! This one is something you choose to do.", file: "51-sort-not-passive.mp3", mood: "encouraging" },
  sortDone: { text: "All sorted! Active and passive footprints are both part of our digital footprint.", file: "52-sort-done.mp3", mood: "excited" },

  // Mission 3: Follow the Digital Trail
  trailIntro: { text: "Let's follow the trail! Answer each sign to light the path.", file: "53-trail-intro.mp3", mood: "thinking" },
  trail1Yes: { text: "Yes! A picture online leaves a digital footprint.", file: "54-trail-1-yes.mp3", mood: "happy" },
  trail1No: { text: "Good try! Pictures we post online can stay there. Try again.", file: "55-trail-1-no.mp3", mood: "encouraging" },
  trail2Yes: { text: "Great thinking! What we watch online may be recorded.", file: "56-trail-2-yes.mp3", mood: "happy" },
  trail2No: { text: "Good try! Even watching online leaves a footprint. Try again.", file: "57-trail-2-no.mp3", mood: "encouraging" },
  trail3Yes: { text: "Right! Football outside does not go online by itself.", file: "58-trail-3-yes.mp3", mood: "happy" },
  trail3No: { text: "Almost there! Playing outside is not online by itself. Try again.", file: "59-trail-3-no.mp3", mood: "encouraging" },
  trail4Yes: { text: "Yes! A comment you write online leaves a footprint.", file: "60-trail-4-yes.mp3", mood: "happy" },
  trail4No: { text: "Try again, Cyber Explorer! Writing online leaves a mark.", file: "61-trail-4-no.mp3", mood: "encouraging" },
  trailDone: { text: "The whole path is glowing! Now let's go to the magic tree.", file: "62-trail-done.mp3", mood: "excited" },

  // Final Challenge: Restore the Forest
  treeIntro: { text: "This is the magic tree! Answer 3 questions to bring the forest back.", file: "63-tree-intro.mp3", mood: "thinking" },
  tree1Yes: { text: "Yes! A digital footprint is a mark we leave online.", file: "64-tree-1-yes.mp3", mood: "happy" },
  tree1No: { text: "Good try! Think about the internet. Try again.", file: "65-tree-1-no.mp3", mood: "encouraging" },
  tree2Yes: { text: "Yes! Watching a video online leaves a footprint.", file: "66-tree-2-yes.mp3", mood: "happy" },
  tree2No: { text: "Let's look carefully! Which one happens online?", file: "67-tree-2-no.mp3", mood: "encouraging" },
  tree3Yes: { text: "You did it! A comment online leaves a footprint.", file: "68-tree-3-yes.mp3", mood: "happy" },
  tree3No: { text: "Almost there! Which one do we do on the internet?", file: "69-tree-3-no.mp3", mood: "encouraging" },
  forestRestored: { text: "You did it! The forest is shining again!", file: "70-forest-restored.mp3", mood: "celebrating" },

  // Reward
  forestStar: { text: "Amazing Job, Cyber Explorer! You earned your first Cyber Star!", file: "71-forest-star.mp3", mood: "celebrating" },
  forestAgain: { text: "Amazing Job, Cyber Explorer! You brought the forest back again!", file: "72-forest-again.mp3", mood: "celebrating" },
  castleOpen: { text: "Privacy Castle is open! Where shall we go?", file: "73-castle-open.mp3", mood: "happy" },
} as const satisfies Record<string, Line>;

export type ForestLineId = keyof typeof FOREST_LINES;
