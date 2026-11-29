import { FOREST_ART } from "./forestArt";
import type { WorldMissions } from "./types";

/**
 * World 01: Footprint Forest. All the words, answers and Digi lines for the
 * four missions live here; the mission components only read this file.
 * To use illustrations instead of the rounded icons, add `image` to an item.
 */
export const FOOTPRINT_FOREST: WorldMissions = {
  scenes: FOREST_ART.scenes,
  restoreEffect: "forest",
  story: {
    title: "The footprints are gone!",
    text: "The magic footprints have disappeared from the forest. Help Digi find them and light up the magic trail again.",
    line: "forestStory",
  },
  missions: [
    {
      id: "detective",
      short: "Detective",
      title: "Footprint Detective",
      instruction: "Tap the 3 things we do online.",
      intro: "detectIntro",
      done: "detectDone",
      activity: {
        kind: "discover",
        wrongTag: "Not online",
        foundTag: "Online",
        items: [
          { id: "video", label: "Watching a video online", icon: "video", correct: true, line: "detectVideo" },
          { id: "football", label: "Playing football", icon: "soccer", correct: false, line: "detectFootball" },
          { id: "photo", label: "Posting a photo", icon: "photo", correct: true, line: "detectPhoto" },
          { id: "apple", label: "Eating an apple", icon: "apple", correct: false, line: "detectApple" },
          { id: "comment", label: "Commenting on a video", icon: "comment", correct: true, line: "detectComment" },
          { id: "toy", label: "Playing with a toy", icon: "toy", correct: false, line: "detectToy" },
        ],
      },
    },
    {
      id: "sort",
      short: "Sort",
      title: "Sort the Footprints",
      instruction: "Drag each card to the right basket.",
      intro: "sortIntro",
      done: "sortDone",
      activity: {
        kind: "sort",
        bins: [
          { id: "active", title: "Active", hint: "Things you choose to do online", icon: "tap", color: "var(--color-bright-green)", wrongLine: "sortNotActive" },
          { id: "passive", title: "Passive", hint: "Saved about your online activity automatically", icon: "auto", color: "var(--color-cyan)", wrongLine: "sortNotPassive" },
        ],
        cards: [
          { id: "photo", text: "Posting a photo", icon: "photo", bin: "active", line: "sortPhoto" },
          { id: "visit", text: "A website saving your visit", icon: "history", bin: "passive", line: "sortVisit" },
          { id: "comment", text: "Writing a comment", icon: "write", bin: "active", line: "sortComment" },
          { id: "remember", text: "A website remembering your activity", icon: "remember", bin: "passive", line: "sortRemember" },
          { id: "like", text: "Liking a post", icon: "like", bin: "active", line: "sortLike" },
          { id: "location", text: "An app collecting your location when permission is enabled", icon: "location", bin: "passive", line: "sortLocation" },
        ],
      },
    },
    {
      id: "trail",
      short: "Trail",
      title: "Follow the Digital Trail",
      instruction: "Answer each sign to light the path.",
      intro: "trailIntro",
      done: "trailDone",
      activity: {
        kind: "trail",
        checkpoints: [
          { id: "t1", icon: "photo", question: "You posted a picture online. What happens?", options: [{ label: "It leaves a digital footprint.", correct: true }, { label: "It disappears forever." }], rightLine: "trail1Yes", wrongLine: "trail1No" },
          { id: "t2", icon: "video", question: "You watch a video online. Can this leave a footprint?", options: [{ label: "Yes, your online activity may be recorded.", correct: true }, { label: "No, videos never leave a footprint." }], rightLine: "trail2Yes", wrongLine: "trail2No" },
          { id: "t3", icon: "soccer", question: "You play football outside. Does this automatically leave a digital footprint?", options: [{ label: "Yes, always." }, { label: "No, not by itself.", correct: true }], rightLine: "trail3Yes", wrongLine: "trail3No" },
          { id: "t4", icon: "comment", question: "You write a comment on a video. Does this leave a footprint?", options: [{ label: "Yes.", correct: true }, { label: "No." }], rightLine: "trail4Yes", wrongLine: "trail4No" },
        ],
      },
    },
    {
      id: "restore",
      short: "Restore",
      title: "Restore the Forest",
      instruction: "Answer the magic tree's 3 questions.",
      intro: "treeIntro",
      done: "forestRestored",
      activity: {
        kind: "challenge",
        doneText: "The forest is back!",
        questions: [
          { id: "f1", question: "What is a digital footprint?", options: [{ label: "A mark we leave when we use the internet.", correct: true }, { label: "A footprint in the sand." }, { label: "A type of computer." }], rightLine: "tree1Yes", wrongLine: "tree1No" },
          { id: "f2", question: "Which activity leaves a digital footprint?", options: [{ label: "Eating an apple." }, { label: "Watching a video online.", correct: true }, { label: "Running outside." }], rightLine: "tree2Yes", wrongLine: "tree2No" },
          { id: "f3", question: "Which activity can leave a digital footprint?", options: [{ label: "Writing a comment online.", correct: true }, { label: "Playing with a toy." }, { label: "Sleeping." }], rightLine: "tree3Yes", wrongLine: "tree3No" },
        ],
      },
    },
  ],
  restored: "forestRestored",
  reward: { firstStar: "forestStar", again: "forestAgain", unlocked: "castleOpen" },
};
