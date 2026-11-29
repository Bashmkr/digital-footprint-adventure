import type { DigiMood } from "../digiLines";

type Line = { text: string; file: string; mood: DigiMood };

/** Digi's lines for World 03: Password Mountain (files 116 onward, for recorded voice later). */
export const MOUNTAIN_LINES = {
  mountainStory: { text: "Brrr! Weak passwords froze the gates. Let's make them strong!", file: "116-mountain-story.mp3", mood: "thinking" },

  // Mission 1: Strong or Weak?
  pwIntro: { text: "These are pretend passwords. Is each one strong or weak?", file: "117-pw-intro.mp3", mood: "thinking" },
  pw12345: { text: "Yes! 12345 is very easy to guess. That is weak.", file: "118-pw-12345.mp3", mood: "happy" },
  pwPassword: { text: "Yes! The word password is easy to guess. That is weak.", file: "119-pw-password.mp3", mood: "happy" },
  pwName: { text: "Yes! A name and 123 is easy to guess. That is weak.", file: "120-pw-name.mp3", mood: "happy" },
  pwBlueCat: { text: "Yes! Long, with letters, numbers and a symbol. That is strong!", file: "121-pw-bluecat.mp3", mood: "happy" },
  pwMoon: { text: "Yes! Long and hard to guess. That is strong!", file: "122-pw-moon.mp3", mood: "happy" },
  pwNotStrong: { text: "Let's look carefully! Is it short or easy to guess?", file: "123-pw-not-strong.mp3", mood: "encouraging" },
  pwNotWeak: { text: "Almost there! This one is long and mixes letters, numbers and symbols.", file: "124-pw-not-weak.mp3", mood: "encouraging" },
  pwDone: { text: "Great sorting! Strong passwords are long and hard to guess.", file: "125-pw-done.mp3", mood: "excited" },

  // Mission 2: Strengthen the Gate
  gateIntro: { text: "tom, 1111 and dog are pretend weak passwords. Tap the 4 things that make a password stronger!", file: "126-gate-intro.mp3", mood: "thinking" },
  gateLonger: { text: "Yes! Longer passwords are stronger.", file: "127-gate-longer.mp3", mood: "happy" },
  gateGuess: { text: "Yes! Hard to guess means hard to break.", file: "128-gate-guess.mp3", mood: "happy" },
  gateMix: { text: "Yes! Mixing letters, numbers and symbols makes it stronger.", file: "129-gate-mix.mp3", mood: "happy" },
  gatePersonal: { text: "Yes! Don't use your name or birthday. People can guess them.", file: "130-gate-personal.mp3", mood: "happy" },
  gateShort: { text: "Let's look carefully! Short passwords are easy to guess.", file: "131-gate-short.mp3", mood: "encouraging" },
  gatePet: { text: "Almost there! A pet's name is easy for others to guess.", file: "132-gate-pet.mp3", mood: "encouraging" },
  gateDone: { text: "You found all 4! The gate is getting stronger!", file: "133-gate-done.mp3", mood: "excited" },

  // Mission 3: Password Safety
  safeIntro: { text: "Let's climb the mountain! Pick the safest choice at each stop.", file: "134-safe-intro.mp3", mood: "thinking" },
  safe1Yes: { text: "Yes! Keep your password secret, even from friends.", file: "135-safe-1-yes.mp3", mood: "happy" },
  safe1No: { text: "Try again, Cyber Explorer! Passwords are not for sharing.", file: "136-safe-1-no.mp3", mood: "encouraging" },
  safe2Yes: { text: "Great thinking! Different places get different passwords.", file: "137-safe-2-yes.mp3", mood: "happy" },
  safe2No: { text: "Almost there! If one password is found, the others stay safe when they are different.", file: "138-safe-2-no.mp3", mood: "encouraging" },
  safe3Yes: { text: "Yes! A trusted adult can help you.", file: "139-safe-3-yes.mp3", mood: "happy" },
  safe3No: { text: "Let's look carefully! Ask a grown-up you trust, not a stranger.", file: "140-safe-3-no.mp3", mood: "encouraging" },
  safe4Yes: { text: "Yes! Cover the keys or wait until no one is looking.", file: "141-safe-4-yes.mp3", mood: "happy" },
  safe4No: { text: "Try again, Cyber Explorer! Don't let others see your password.", file: "142-safe-4-no.mp3", mood: "encouraging" },
  safe5Yes: { text: "Yes! A parent or teacher can help you log in safely.", file: "143-safe-5-yes.mp3", mood: "happy" },
  safe5No: { text: "Almost there! Never ask strangers in a game for help with your account.", file: "144-safe-5-no.mp3", mood: "encouraging" },
  safeDone: { text: "We reached the top! Now let's open the gates.", file: "145-safe-done.mp3", mood: "excited" },

  // Final Challenge
  mountainFinalIntro: { text: "Answer 3 questions to unlock the mountain gates!", file: "146-mountain-final-intro.mp3", mood: "thinking" },
  mq1Yes: { text: "Yes! Blue!River82 is long and mixed. That is strongest!", file: "147-mq-1-yes.mp3", mood: "happy" },
  mq1No: { text: "Almost there! Which one is longest and hardest to guess?", file: "148-mq-1-no.mp3", mood: "encouraging" },
  mq2Yes: { text: "Yes! Never share your password, even with a friend.", file: "149-mq-2-yes.mp3", mood: "happy" },
  mq2No: { text: "Let's look carefully! Passwords are secret.", file: "150-mq-2-no.mp3", mood: "encouraging" },
  mq3Yes: { text: "Great thinking! The other accounts stay better protected.", file: "151-mq-3-yes.mp3", mood: "happy" },
  mq3No: { text: "Try again, Cyber Explorer! Think about keeping accounts safe.", file: "152-mq-3-no.mp3", mood: "encouraging" },
  mountainRestored: { text: "You did it! The mountain gates are open!", file: "153-mountain-restored.mp3", mood: "celebrating" },

  // Reward
  mountainStar: { text: "Amazing Job, Cyber Explorer! You earned your third Cyber Star!", file: "154-mountain-star.mp3", mood: "celebrating" },
  mountainAgain: { text: "Amazing Job, Cyber Explorer! The gates are strong again!", file: "155-mountain-again.mp3", mood: "celebrating" },
  islandOpen: { text: "Cyber Hero Island is open! Where shall we go?", file: "156-island-open.mp3", mood: "happy" },
} as const satisfies Record<string, Line>;

export type MountainLineId = keyof typeof MOUNTAIN_LINES;
