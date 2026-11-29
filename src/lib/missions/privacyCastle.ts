import type { WorldMissions } from "./types";

/**
 * World 02: Privacy Castle. Private or public, safe sharing choices, building
 * the privacy shield, and a final challenge that restores the castle shields.
 * Background: the approved Privacy Castle world art (no new art needed).
 */
export const PRIVACY_CASTLE: WorldMissions = {
  token: "shield",
  restoreEffect: "castle",
  story: {
    title: "The shields are gone!",
    text: "Private information was shared carelessly, and the castle's magic shields faded away. Help Digi make them strong again.",
    line: "castleStory",
  },
  missions: [
    {
      id: "private",
      short: "Sort",
      title: "Private or Public?",
      instruction: "Drag each card to the right box.",
      intro: "privIntro",
      done: "privDone",
      activity: {
        kind: "sort",
        bins: [
          { id: "share", title: "OK to share", hint: "Only with a grown-up's OK", icon: "thumbUp", color: "var(--color-bright-green)", wrongLine: "privNotShare" },
          { id: "private", title: "Keep private", hint: "Just for you and your family", icon: "lock", color: "var(--color-purple)", wrongLine: "privNotPrivate" },
        ],
        cards: [
          { id: "color", text: "Your favorite color", icon: "palette", bin: "share", line: "privColor" },
          { id: "address", text: "Your home address", icon: "home", bin: "private", line: "privAddress" },
          { id: "animal", text: "Your favorite animal", icon: "pets", bin: "share", line: "privAnimal" },
          { id: "password", text: "Your password", icon: "password", bin: "private", line: "privPassword" },
          { id: "hobby", text: "Your favorite hobby", icon: "brush", bin: "share", line: "privHobby" },
          { id: "phone", text: "Your phone number", icon: "call", bin: "private", line: "privPhone" },
          { id: "school", text: "Your school's name and where it is", icon: "school", bin: "private", line: "privSchool" },
        ],
      },
    },
    {
      id: "sharing",
      short: "Shield",
      title: "The Sharing Shield",
      instruction: "Pick the safest choice.",
      intro: "shareIntro",
      done: "shareDone",
      activity: {
        kind: "trail",
        stepLabel: "Choice",
        doneText: "The shield path is glowing!",
        checkpoints: [
          { id: "s1", icon: "personAlert", question: "A stranger in a game asks where you live.", options: [{ label: "Don't tell. Tell a trusted adult.", correct: true }, { label: "Tell them your address." }], rightLine: "share1Yes", wrongLine: "share1No" },
          { id: "s2", icon: "draw", question: "A friend asks to see your funny drawing.", options: [{ label: "Add your home address to it." }, { label: "Share it, with a grown-up's OK.", correct: true }], rightLine: "share2Yes", wrongLine: "share2No" },
          { id: "s3", icon: "password", question: "Someone asks for your password.", options: [{ label: "Say no. Passwords are secret.", correct: true }, { label: "Tell them your password." }], rightLine: "share3Yes", wrongLine: "share3No" },
          { id: "s4", icon: "apparel", question: "You want to post a photo in your school uniform.", options: [{ label: "Post it right away." }, { label: "Ask a grown-up first. It shows your school.", correct: true }], rightLine: "share4Yes", wrongLine: "share4No" },
          { id: "s5", icon: "sportsEsports", question: "A game asks for your phone number and address.", options: [{ label: "Stop and ask a trusted adult.", correct: true }, { label: "Type it all in." }], rightLine: "share5Yes", wrongLine: "share5No" },
        ],
      },
    },
    {
      id: "build",
      short: "Build",
      title: "Build the Privacy Shield",
      instruction: "Tap the 3 actions that keep you safe.",
      intro: "buildIntro",
      done: "buildDone",
      activity: {
        kind: "discover",
        token: "shield",
        countLabel: "Shield pieces",
        foundTag: "Safe!",
        wrongTag: "Not safe",
        items: [
          { id: "passwords", label: "Keep passwords private", icon: "key", correct: true, line: "buildPasswords" },
          { id: "address", label: "Share your home address with everyone", icon: "home", correct: false, line: "buildAddress" },
          { id: "ask", label: "Ask an adult before sharing personal information", icon: "supervisorAccount", correct: true, line: "buildAsk" },
          { id: "phone", label: "Tell a stranger your phone number", icon: "call", correct: false, line: "buildPhone" },
          { id: "settings", label: "Use privacy settings with an adult", icon: "settings", correct: true, line: "buildSettings" },
        ],
      },
    },
    {
      id: "shields",
      short: "Restore",
      title: "Restore the Shields",
      instruction: "Answer 3 questions about privacy.",
      intro: "castleFinalIntro",
      done: "castleRestored",
      activity: {
        kind: "challenge",
        doneText: "The shields are back!",
        lightsLabel: "Shields",
        questions: [
          { id: "c1", question: "Which information should you keep private?", options: [{ label: "Favorite color" }, { label: "Password", correct: true }, { label: "Favorite game" }], rightLine: "cq1Yes", wrongLine: "cq1No" },
          { id: "c2", question: "A stranger asks where you live. What should you do?", options: [{ label: "Tell them." }, { label: "Don't share. Ask a trusted adult.", correct: true }, { label: "Send them a picture of your house." }], rightLine: "cq2Yes", wrongLine: "cq2No" },
          { id: "c3", question: "Before posting a picture, what should you do?", options: [{ label: "Think about what it shows and ask permission when needed.", correct: true }, { label: "Post it right away." }, { label: "Share it with everyone." }], rightLine: "cq3Yes", wrongLine: "cq3No" },
        ],
      },
    },
  ],
  restored: "castleRestored",
  reward: { firstStar: "castleStar", again: "castleAgain", unlocked: "mountainOpen" },
};
