import type { WorldMissions } from "./types";

/** World 04: Cyber Hero Island. Kind footprints, hero choices and a hero reputation. */
export const CYBER_HERO_ISLAND: WorldMissions = {
  token: "bolt",
  restoreEffect: "island",
  story: {
    title: "The city needs power!",
    text: "Cyber Hero Island runs on kindness, respect and smart choices. Help Digi light up the city again.",
    line: "islandStory",
  },
  missions: [
    {
      id: "kind",
      short: "Sort",
      title: "Kind or Unkind?",
      instruction: "Drag each card to the right box.",
      intro: "kindIntro",
      done: "kindDone",
      activity: {
        kind: "sort",
        bins: [
          { id: "kind", title: "Kind", hint: "Makes people feel good", icon: "favorite", color: "var(--color-bright-green)", wrongLine: "kindNotKind" },
          { id: "unkind", title: "Unkind", hint: "Can hurt someone's feelings", icon: "heartBroken", color: "var(--color-coral)", wrongLine: "kindNotUnkind" },
        ],
        cards: [
          { id: "chat", text: "Saying something kind in a game chat", icon: "chat", bin: "kind", line: "kindChat" },
          { id: "laugh", text: "Laughing at someone's mistake", icon: "sentimentVeryDissatisfied", bin: "unkind", line: "kindLaugh" },
          { id: "help", text: "Helping a friend", icon: "handshake", bin: "kind", line: "kindHelp" },
          { id: "photo", text: "Posting an embarrassing photo of someone", icon: "noPhotography", bin: "unkind", line: "kindPhoto" },
          { id: "cheer", text: "Cheering on another player", icon: "celebration", bin: "kind", line: "kindCheer" },
          { id: "hurt", text: "Sending a hurtful comment", icon: "moodBad", bin: "unkind", line: "kindHurt" },
        ],
      },
    },
    {
      id: "choices",
      short: "Hero",
      title: "The Digital Hero Choices",
      instruction: "Pick the hero choice.",
      intro: "heroIntro",
      done: "heroDone",
      activity: {
        kind: "trail",
        stepLabel: "Choice",
        doneText: "Hero choices complete!",
        checkpoints: [
          { id: "h1", icon: "comment", question: "Someone writes a mean comment about your friend.", options: [{ label: "Don't join in. Tell a trusted adult.", correct: true }, { label: "Write a mean comment back." }], rightLine: "hero1Yes", wrongLine: "hero1No" },
          { id: "h2", icon: "mail", question: "You get a message that upsets you.", options: [{ label: "Keep it a secret." }, { label: "Tell a trusted adult.", correct: true }], rightLine: "hero2Yes", wrongLine: "hero2No" },
          { id: "h3", icon: "photo", question: "You see a photo of someone that they may not want shared.", options: [{ label: "Don't share it.", correct: true }, { label: "Send it to everyone." }], rightLine: "hero3Yes", wrongLine: "hero3No" },
          { id: "h4", icon: "forum", question: "You disagree with someone online.", options: [{ label: "Call them names." }, { label: "Say it kindly and respectfully.", correct: true }], rightLine: "hero4Yes", wrongLine: "hero4No" },
          { id: "h5", icon: "group", question: "A group chat is being mean to a classmate. They ask you to join.", options: [{ label: "Say no and tell a trusted adult.", correct: true }, { label: "Join the group chat." }], rightLine: "hero5Yes", wrongLine: "hero5No" },
        ],
      },
    },
    {
      id: "reputation",
      short: "Lights",
      title: "Build Your Hero Reputation",
      instruction: "Tap the 6 hero actions to light the city.",
      intro: "repIntro",
      done: "repDone",
      activity: {
        kind: "discover",
        token: "bolt",
        countLabel: "City lights",
        foundTag: "Hero!",
        wrongTag: "Not a hero move",
        items: [
          { id: "respect", label: "Be respectful", icon: "frontHand", correct: true, line: "repRespect" },
          { id: "think", label: "Think before posting", icon: "lightbulb", correct: true, line: "repThink" },
          { id: "jokes", label: "Share mean jokes", icon: "moodBad", correct: false, line: "repJokes" },
          { id: "help", label: "Help others", icon: "volunteerActivism", correct: true, line: "repHelp" },
          { id: "protect", label: "Protect personal information", icon: "shieldLock", correct: true, line: "repProtect" },
          { id: "rush", label: "Post without thinking", icon: "share", correct: false, line: "repRush" },
          { id: "honest", label: "Be honest", icon: "verified", correct: true, line: "repHonest" },
          { id: "kindness", label: "Spread kindness", icon: "favorite", correct: true, line: "repKind" },
        ],
      },
    },
    {
      id: "power",
      short: "Power",
      title: "Power the Island",
      instruction: "Answer 3 hero questions.",
      intro: "islandFinalIntro",
      done: "islandRestored",
      activity: {
        kind: "challenge",
        doneText: "The island is shining!",
        lightsLabel: "Power lights",
        questions: [
          { id: "i1", question: "Which is a kind digital footprint?", options: [{ label: "A supportive comment.", correct: true }, { label: "An insulting comment." }, { label: "Sharing a secret." }], rightLine: "iq1Yes", wrongLine: "iq1No" },
          { id: "i2", question: "Someone is being bullied online. What should you do?", options: [{ label: "Join in." }, { label: "Forward the messages." }, { label: "Don't take part, and tell a trusted adult.", correct: true }], rightLine: "iq2Yes", wrongLine: "iq2No" },
          { id: "i3", question: "What should you think about before posting?", options: [{ label: "Is it kind, safe and appropriate?", correct: true }, { label: "Can I post it as fast as possible?" }, { label: "Will everyone see it?" }], rightLine: "iq3Yes", wrongLine: "iq3No" },
        ],
      },
    },
  ],
  restored: "islandRestored",
  reward: { firstStar: "islandStar", again: "islandAgain", unlocked: "heroFinale" },
};
