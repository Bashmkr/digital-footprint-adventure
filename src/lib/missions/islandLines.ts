import type { DigiMood } from "../digiLines";

type Line = { text: string; file: string; mood: DigiMood };

/** Digi's lines for World 04: Cyber Hero Island and the finale (files 157 onward). */
export const ISLAND_LINES = {
  islandStory: { text: "The city lights are off! Kind and smart choices will power them up.", file: "157-island-story.mp3", mood: "thinking" },

  // Mission 1: Kind or Unkind?
  kindIntro: { text: "What we do online affects other people. Is each one kind or unkind?", file: "158-kind-intro.mp3", mood: "thinking" },
  kindChat: { text: "Yes! Kind words in a game chat make people smile.", file: "159-kind-chat.mp3", mood: "happy" },
  kindLaugh: { text: "Yes! Laughing at a mistake can hurt. That is unkind.", file: "160-kind-laugh.mp3", mood: "happy" },
  kindHelp: { text: "Yes! Helping a friend is kind.", file: "161-kind-help.mp3", mood: "happy" },
  kindPhoto: { text: "Yes! Posting an embarrassing photo of someone is unkind.", file: "162-kind-photo.mp3", mood: "happy" },
  kindCheer: { text: "Yes! Cheering on other players is kind.", file: "163-kind-cheer.mp3", mood: "happy" },
  kindHurt: { text: "Yes! A hurtful comment is unkind.", file: "164-kind-hurt.mp3", mood: "happy" },
  kindNotKind: { text: "Let's look carefully! How would this make someone feel?", file: "165-kind-not-kind.mp3", mood: "encouraging" },
  kindNotUnkind: { text: "Almost there! This one would make someone feel good.", file: "166-kind-not-unkind.mp3", mood: "encouraging" },
  kindDone: { text: "Great sorting! Kind footprints make the internet a better place.", file: "167-kind-done.mp3", mood: "excited" },

  // Mission 2: The Digital Hero Choices
  heroIntro: { text: "Cyber Heroes make smart choices. Pick the hero choice each time!", file: "168-hero-intro.mp3", mood: "thinking" },
  hero1Yes: { text: "Yes! Don't join in, and tell a trusted adult.", file: "169-hero-1-yes.mp3", mood: "happy" },
  hero1No: { text: "Try again, Cyber Explorer! Being mean back makes it worse.", file: "170-hero-1-no.mp3", mood: "encouraging" },
  hero2Yes: { text: "Yes! A trusted adult can help when something upsets you.", file: "171-hero-2-yes.mp3", mood: "happy" },
  hero2No: { text: "Almost there! You don't have to keep it to yourself.", file: "172-hero-2-no.mp3", mood: "encouraging" },
  hero3Yes: { text: "Great thinking! Don't share pictures people may not want shared.", file: "173-hero-3-yes.mp3", mood: "happy" },
  hero3No: { text: "Let's look carefully! How would they feel if everyone saw it?", file: "174-hero-3-no.mp3", mood: "encouraging" },
  hero4Yes: { text: "Yes! We can disagree and still be kind.", file: "175-hero-4-yes.mp3", mood: "happy" },
  hero4No: { text: "Try again, Cyber Explorer! Treat people online like you do in real life.", file: "176-hero-4-no.mp3", mood: "encouraging" },
  hero5Yes: { text: "Yes! Say no to bullying and tell a trusted adult.", file: "177-hero-5-yes.mp3", mood: "happy" },
  hero5No: { text: "Almost there! Heroes never join in with bullying.", file: "178-hero-5-no.mp3", mood: "encouraging" },
  heroDone: { text: "You made every hero choice! Let's light up the city!", file: "179-hero-done.mp3", mood: "excited" },

  // Mission 3: Build Your Hero Reputation
  repIntro: { text: "Tap the 6 hero actions. Each one lights up part of the city!", file: "180-rep-intro.mp3", mood: "thinking" },
  repRespect: { text: "Yes! Being respectful lights up the city!", file: "181-rep-respect.mp3", mood: "happy" },
  repThink: { text: "Yes! Think before you post.", file: "182-rep-think.mp3", mood: "happy" },
  repHelp: { text: "Yes! Helping others is what heroes do.", file: "183-rep-help.mp3", mood: "happy" },
  repProtect: { text: "Yes! Protect your personal information.", file: "184-rep-protect.mp3", mood: "happy" },
  repHonest: { text: "Yes! Being honest builds trust.", file: "185-rep-honest.mp3", mood: "happy" },
  repKind: { text: "Yes! Spreading kindness makes everything brighter.", file: "186-rep-kind.mp3", mood: "happy" },
  repJokes: { text: "Let's look carefully! Mean jokes can hurt people.", file: "187-rep-jokes.mp3", mood: "encouraging" },
  repRush: { text: "Almost there! Heroes stop and think before they post.", file: "188-rep-rush.mp3", mood: "encouraging" },
  repDone: { text: "The whole city is glowing! You have a hero reputation!", file: "189-rep-done.mp3", mood: "excited" },

  // Final Challenge
  islandFinalIntro: { text: "Answer 3 questions to power up Cyber Hero Island!", file: "190-island-final-intro.mp3", mood: "thinking" },
  iq1Yes: { text: "Yes! A supportive comment is a kind footprint.", file: "191-iq-1-yes.mp3", mood: "happy" },
  iq1No: { text: "Almost there! Which one would make someone feel good?", file: "192-iq-1-no.mp3", mood: "encouraging" },
  iq2Yes: { text: "Yes! Don't take part, and tell a trusted adult.", file: "193-iq-2-yes.mp3", mood: "happy" },
  iq2No: { text: "Let's look carefully! Heroes never join bullying.", file: "194-iq-2-no.mp3", mood: "encouraging" },
  iq3Yes: { text: "Great thinking! Is it kind, safe and appropriate?", file: "195-iq-3-yes.mp3", mood: "happy" },
  iq3No: { text: "Try again, Cyber Explorer! What do heroes think about first?", file: "196-iq-3-no.mp3", mood: "encouraging" },
  islandRestored: { text: "You did it! Cyber Hero Island is shining!", file: "197-island-restored.mp3", mood: "celebrating" },

  // Reward and finale
  islandStar: { text: "Amazing Job, Cyber Hero! You earned your fourth Cyber Star!", file: "198-island-star.mp3", mood: "celebrating" },
  islandAgain: { text: "Amazing Job, Cyber Hero! The island is shining again!", file: "199-island-again.mp3", mood: "celebrating" },
  heroFinale: { text: "You found all 4 Cyber Stars! You are a real Cyber Hero!", file: "200-hero-finale.mp3", mood: "celebrating" },
  heroReplay: { text: "Want to play a world again? Tap one!", file: "201-hero-replay.mp3", mood: "happy" },
} as const satisfies Record<string, Line>;

export type IslandLineId = keyof typeof ISLAND_LINES;
