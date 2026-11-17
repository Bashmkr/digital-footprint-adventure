# What changed: squirrel Digi + UI refinement (17 Nov 2026)

## How to update your website

1. Unzip `digital-footprint-adventure.zip`. Either replace your old project folder with it, or copy the files listed below over your copy.
2. In the project folder, run `npm install` and then `npm run build`.
3. Deploy the same way you did before (for example with `npm run start`, or by uploading through your host).

Nothing changed in the backend, the database or Supabase. No new settings or environment variables are needed.

## Summary

- **Mascot:** Digi is now the digital squirrel, with 4 approved poses: standing, happy, excited and thinking. Each line Digi says picks the matching pose on every screen. The old robot files are kept but no longer used.
- **Touch first:**
  - Hover effects only run with a mouse.
  - Every button, key, card and character has a pressed state.
  - The chosen explorer gets a cyan ring and a check mark.
  - Disabled buttons look flat grey and give a small shake when tapped.
  - Keypad keys flash when pressed.
- **Readability:** no student-facing text is smaller than 20px. World names, the Cyber Stars counter, step dots, hints and "Change room" are all bigger.
- **Lobby:**
  - A "Next stop: Footprint Forest" label and four tappable stars above the portal.
  - Digi floats while waiting and tilts his head every 12 seconds or so.
  - Tapping Digi plays 4 different reactions, and tapping the explorer also gets a line from Digi.
  - Clear status steps: You joined → Waiting for your teacher → Adventure starts.
  - "Your room 482 913", and "Your crew" with empty seats for classmates.
- **Join:** each character stands on its own pad, and the explorer appears next to Digi at a matching size.
- **Tested** on 12 screen sizes (iPad mini, iPad 10th gen, iPad Pro 11 and 13 in both orientations, three Chromebook sizes and a desktop), with the browser bars taken into account: 756 of 756 checks pass.

## New files (12)

- `public/assets/characters/digi/digi-excited-296.webp`
- `public/assets/characters/digi/digi-excited-493.webp`
- `public/assets/characters/digi/digi-happy-314.webp`
- `public/assets/characters/digi/digi-happy-523.webp`
- `public/assets/characters/digi/digi-headshot-256.webp`
- `public/assets/characters/digi/digi-headshot-512.webp`
- `public/assets/characters/digi/digi-standing-1024.webp`
- `public/assets/characters/digi/digi-standing-512.webp`
- `public/assets/characters/digi/digi-thinking-268.webp`
- `public/assets/characters/digi/digi-thinking-447.webp`
- `src/components/characters/DigiMood.module.css`
- `src/lib/digiMood.ts`

## Changed files (35)

- `README.md`
- `public/assets/MANIFEST.md`
- `public/audio/digi/README.md`
- `src/components/characters/AvatarOption.module.css`
- `src/components/characters/CharacterImage.tsx`
- `src/components/characters/Digi.tsx`
- `src/components/characters/DigiHeadshot.module.css`
- `src/components/characters/DigiHeadshot.tsx`
- `src/components/characters/DigiPortal.module.css`
- `src/components/characters/DigiPortal.tsx`
- `src/components/characters/DigiReactions.module.css`
- `src/components/characters/DigiReactions.tsx`
- `src/components/characters/LobbyStage.module.css`
- `src/components/characters/LobbyStage.tsx`
- `src/components/characters/SpeechBubble.module.css`
- `src/components/characters/TappableExplorer.module.css`
- `src/components/characters/TappableExplorer.tsx`
- `src/components/game/NumberKeypad.module.css`
- `src/components/game/NumberKeypad.tsx`
- `src/components/game/StarCounter.module.css`
- `src/components/game/StarCounter.tsx`
- `src/components/layout/StepDots.module.css`
- `src/components/layout/WorldStrip.module.css`
- `src/components/screens/JoinScreen.module.css`
- `src/components/screens/JoinScreen.tsx`
- `src/components/screens/LobbyScreen.module.css`
- `src/components/screens/LobbyScreen.tsx`
- `src/components/screens/WelcomeScreen.module.css`
- `src/components/screens/WelcomeScreen.tsx`
- `src/components/ui/Button.module.css`
- `src/components/ui/Button.tsx`
- `src/components/ui/TextField.module.css`
- `src/lib/assets.ts`
- `src/lib/digiLines.ts`
- `src/styles/tokens.css`
