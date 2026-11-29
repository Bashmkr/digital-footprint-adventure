import type { WorldMissions } from "./types";

/**
 * World 03: Password Mountain. Every password here is pretend: students never
 * type, create or submit a password, and nothing is saved.
 */
export const PASSWORD_MOUNTAIN: WorldMissions = {
  token: "key",
  restoreEffect: "mountain",
  story: {
    title: "The gates are locked!",
    text: "Weak passwords froze the magic gates of Password Mountain. Help Digi make them strong so we can climb.",
    line: "mountainStory",
  },
  missions: [
    {
      id: "strength",
      short: "Sort",
      title: "Strong or Weak?",
      instruction: "Sort the pretend passwords.",
      intro: "pwIntro",
      done: "pwDone",
      activity: {
        kind: "sort",
        bins: [
          { id: "weak", title: "Weak", hint: "Short or easy to guess", icon: "lockOpen", color: "var(--color-coral)", wrongLine: "pwNotWeak" },
          { id: "strong", title: "Strong", hint: "Long and hard to guess", icon: "lock", color: "var(--color-bright-green)", wrongLine: "pwNotStrong" },
        ],
        cards: [
          { id: "p12345", text: "12345", icon: "password", bin: "weak", line: "pw12345" },
          { id: "bluecat", text: "BlueCat!72", icon: "password", bin: "strong", line: "pwBlueCat" },
          { id: "password", text: "password", icon: "password", bin: "weak", line: "pwPassword" },
          { id: "sara", text: "sara123", icon: "password", bin: "weak", line: "pwName" },
          { id: "moon", text: "Moon$River48", icon: "password", bin: "strong", line: "pwMoon" },
        ],
      },
    },
    {
      id: "gate",
      short: "Gate",
      title: "Strengthen the Gate",
      instruction: "Weak: tom, 1111, dog. Tap 4 ways to make them stronger.",
      intro: "gateIntro",
      done: "gateDone",
      activity: {
        kind: "discover",
        token: "key",
        countLabel: "Gate keys",
        foundTag: "Stronger!",
        wrongTag: "Weaker",
        items: [
          { id: "longer", label: "Make it longer", icon: "straighten", correct: true, line: "gateLonger" },
          { id: "short", label: "Make it very short", icon: "shortText", correct: false, line: "gateShort" },
          { id: "guess", label: "Make it hard to guess", icon: "psychologyAlt", correct: true, line: "gateGuess" },
          { id: "mix", label: "Mix letters, numbers and symbols", icon: "emojiSymbols", correct: true, line: "gateMix" },
          { id: "pet", label: "Use your pet's name", icon: "pets", correct: false, line: "gatePet" },
          { id: "personal", label: "Don't use your name or birthday", icon: "personOff", correct: true, line: "gatePersonal" },
        ],
      },
    },
    {
      id: "safety",
      short: "Safety",
      title: "Password Safety",
      instruction: "Pick the safest choice.",
      intro: "safeIntro",
      done: "safeDone",
      activity: {
        kind: "trail",
        stepLabel: "Stop",
        doneText: "We reached the top!",
        checkpoints: [
          { id: "m1", icon: "group", question: "Your friend asks for your password.", options: [{ label: "Keep it secret, even from friends.", correct: true }, { label: "Tell your friend." }], rightLine: "safe1Yes", wrongLine: "safe1No" },
          { id: "m2", icon: "repeat", question: "You use the same password everywhere.", options: [{ label: "Keep using the same one." }, { label: "Use different passwords for different places.", correct: true }], rightLine: "safe2Yes", wrongLine: "safe2No" },
          { id: "m3", icon: "help", question: "You forget your password.", options: [{ label: "Ask a trusted adult to help.", correct: true }, { label: "Ask a stranger online." }], rightLine: "safe3Yes", wrongLine: "safe3No" },
          { id: "m4", icon: "visibility", question: "Someone is watching while you type your password.", options: [{ label: "Keep typing so they can see." }, { label: "Cover the keys or wait.", correct: true }], rightLine: "safe4Yes", wrongLine: "safe4No" },
          { id: "m5", icon: "login", question: "You need help logging into an account.", options: [{ label: "Ask a parent or teacher.", correct: true }, { label: "Ask someone in a game chat." }], rightLine: "safe5Yes", wrongLine: "safe5No" },
        ],
      },
    },
    {
      id: "gates",
      short: "Unlock",
      title: "Unlock the Gates",
      instruction: "Answer 3 questions about passwords.",
      intro: "mountainFinalIntro",
      done: "mountainRestored",
      activity: {
        kind: "challenge",
        doneText: "The gates are open!",
        lightsLabel: "Gate locks",
        questions: [
          { id: "q1", question: "Which password is strongest?", options: [{ label: "123456" }, { label: "cat" }, { label: "Blue!River82", correct: true }], rightLine: "mq1Yes", wrongLine: "mq1No" },
          { id: "q2", question: "Should you share your password with your friend?", options: [{ label: "Yes" }, { label: "No", correct: true }], rightLine: "mq2Yes", wrongLine: "mq2No" },
          { id: "q3", question: "Why is using different passwords safer?", options: [{ label: "If one is found, your other accounts are better protected.", correct: true }, { label: "It makes games faster." }, { label: "It helps friends log in." }], rightLine: "mq3Yes", wrongLine: "mq3No" },
        ],
      },
    },
  ],
  restored: "mountainRestored",
  reward: { firstStar: "mountainStar", again: "mountainAgain", unlocked: "islandOpen" },
};
