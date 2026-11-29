import type { DigiMood } from "../digiLines";

type Line = { text: string; file: string; mood: DigiMood };

/** Digi's lines for World 02: Privacy Castle (files 74 onward, for recorded voice later). */
export const CASTLE_LINES = {
  castleStory: { text: "Oh no! The castle shields are gone. Let's make them strong again!", file: "74-castle-story.mp3", mood: "thinking" },

  // Mission 1: Private or Public?
  privIntro: { text: "Some things are OK to share. Some things we keep private. Let's sort!", file: "75-priv-intro.mp3", mood: "thinking" },
  privColor: { text: "Yes! A favorite color is OK to share, with a grown-up's OK.", file: "76-priv-color.mp3", mood: "happy" },
  privAnimal: { text: "Yes! A favorite animal is OK to share, with a grown-up's OK.", file: "77-priv-animal.mp3", mood: "happy" },
  privHobby: { text: "Yes! A favorite hobby is OK to share, with a grown-up's OK.", file: "78-priv-hobby.mp3", mood: "happy" },
  privAddress: { text: "Yes! Your home address is private. Keep it safe.", file: "79-priv-address.mp3", mood: "happy" },
  privPassword: { text: "Yes! Passwords are always private.", file: "80-priv-password.mp3", mood: "happy" },
  privPhone: { text: "Yes! Your phone number is private.", file: "81-priv-phone.mp3", mood: "happy" },
  privSchool: { text: "Yes! Where your school is tells people where you are. Keep it private.", file: "82-priv-school.mp3", mood: "happy" },
  privNotShare: { text: "Let's look carefully! This can help a stranger find you. Keep it private.", file: "83-priv-not-share.mp3", mood: "encouraging" },
  privNotPrivate: { text: "Almost there! This one does not tell people who you are or where you live.", file: "84-priv-not-private.mp3", mood: "encouraging" },
  privDone: { text: "Great sorting! Even fun things are best shared with people you know, and with a grown-up's OK.", file: "85-priv-done.mp3", mood: "excited" },

  // Mission 2: The Sharing Shield
  shareIntro: { text: "Let's walk to the shield! Pick the safest choice each time.", file: "86-share-intro.mp3", mood: "thinking" },
  share1Yes: { text: "Yes! Never tell a stranger where you live. Tell a trusted adult.", file: "87-share-1-yes.mp3", mood: "happy" },
  share1No: { text: "Try again, Cyber Explorer! We don't share our address with strangers.", file: "88-share-1-no.mp3", mood: "encouraging" },
  share2Yes: { text: "Great thinking! A drawing is fine to share with a friend, with a grown-up's OK.", file: "89-share-2-yes.mp3", mood: "happy" },
  share2No: { text: "Almost there! Share the drawing, but keep your address private.", file: "90-share-2-no.mp3", mood: "encouraging" },
  share3Yes: { text: "Yes! Passwords are secret. Never share them.", file: "91-share-3-yes.mp3", mood: "happy" },
  share3No: { text: "Let's look carefully! A password is a secret, just for you.", file: "92-share-3-no.mp3", mood: "encouraging" },
  share4Yes: { text: "Yes! Think before you post. A uniform can show where you go to school.", file: "93-share-4-yes.mp3", mood: "happy" },
  share4No: { text: "Almost there! Ask a grown-up before posting photos.", file: "94-share-4-no.mp3", mood: "encouraging" },
  share5Yes: { text: "Yes! Stop and ask a trusted adult. A game doesn't need all that.", file: "95-share-5-yes.mp3", mood: "happy" },
  share5No: { text: "Try again, Cyber Explorer! Ask an adult before typing personal information.", file: "96-share-5-no.mp3", mood: "encouraging" },
  shareDone: { text: "You made all the safe choices! Now let's build the shield.", file: "97-share-done.mp3", mood: "excited" },

  // Mission 3: Build the Privacy Shield
  buildIntro: { text: "Tap the 3 actions that keep us safe. Each one adds a shield piece!", file: "98-build-intro.mp3", mood: "thinking" },
  buildPasswords: { text: "Yes! Keeping passwords private makes the shield strong.", file: "99-build-passwords.mp3", mood: "happy" },
  buildAsk: { text: "Yes! Ask an adult before sharing personal information.", file: "100-build-ask.mp3", mood: "happy" },
  buildSettings: { text: "Yes! Privacy settings help keep your things safe. Check them with an adult.", file: "101-build-settings.mp3", mood: "happy" },
  buildAddress: { text: "Let's look carefully! Your home address should stay private.", file: "102-build-address.mp3", mood: "encouraging" },
  buildPhone: { text: "Try again, Cyber Explorer! We never give strangers our phone number.", file: "103-build-phone.mp3", mood: "encouraging" },
  buildDone: { text: "All 3 shield pieces are back! The castle is getting stronger!", file: "104-build-done.mp3", mood: "excited" },

  // Final Challenge
  castleFinalIntro: { text: "Answer 3 questions to restore the castle shields!", file: "105-castle-final-intro.mp3", mood: "thinking" },
  cq1Yes: { text: "Yes! A password is always private.", file: "106-cq-1-yes.mp3", mood: "happy" },
  cq1No: { text: "Almost there! Which one is a secret?", file: "107-cq-1-no.mp3", mood: "encouraging" },
  cq2Yes: { text: "Yes! Don't share. Ask a trusted adult.", file: "108-cq-2-yes.mp3", mood: "happy" },
  cq2No: { text: "Let's look carefully! We keep where we live private.", file: "109-cq-2-no.mp3", mood: "encouraging" },
  cq3Yes: { text: "Great thinking! Always think before you post.", file: "110-cq-3-yes.mp3", mood: "happy" },
  cq3No: { text: "Try again, Cyber Explorer! What should we do before posting?", file: "111-cq-3-no.mp3", mood: "encouraging" },
  castleRestored: { text: "You did it! The castle shields are shining again!", file: "112-castle-restored.mp3", mood: "celebrating" },

  // Reward
  castleStar: { text: "Amazing Job, Cyber Explorer! You earned your second Cyber Star!", file: "113-castle-star.mp3", mood: "celebrating" },
  castleAgain: { text: "Amazing Job, Cyber Explorer! The castle is safe again!", file: "114-castle-again.mp3", mood: "celebrating" },
  mountainOpen: { text: "Password Mountain is open! Where shall we go?", file: "115-mountain-open.mp3", mood: "happy" },
} as const satisfies Record<string, Line>;

export type CastleLineId = keyof typeof CASTLE_LINES;
