# Digital Footprint Adventure

A classroom web game for Grades 1–3. Students help **Digi**, the digital squirrel, find 4 Cyber Stars across four worlds.

**Current phase:** UI refinement and the new squirrel mascot (Landing, Join, Lobby). Visual and front-end only: no backend, no gameplay yet.
**Design rules:** `DIGITAL_FOOTPRINT_DESIGN_SYSTEM.md` v2.0 (in the project files `design-system/` folder).

## Run it locally

Requirements: Node.js 20 or newer (tested with Node 22).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

Other checks: `npm run lint` and `npm run typecheck`.

## Screens

| Route | Screen | What it does |
|---|---|---|
| `/` | Landing | Digi's welcome, **Join Adventure**, Cyber Stars 0/4, world cards: World 1 *ready* (opens Join), Worlds 2–4 *locked* (tap: Digi says "That world is locked. Let's join first!") |
| `/join` | Join | Step 1: 6-digit room code on a large number keypad (a physical keyboard and paste also work). Step 2: name. Step 3: explorer. Then **Join Game** |
| `/join?room=482913` | Join from a room link | Skips the keypad and starts at the name step, with a "Change room" button. A broken link shows the keypad with a friendly message |
| `/lobby` | Lobby | Digi and the chosen explorer by the Footprint Forest portal ("Next stop"). Tap Digi, the explorer or the stars for short reactions. Shows the room, the status steps (joined → waiting for your teacher → adventure starts) and "Your crew" with empty seats. **Leave** asks for confirmation |

Join details are kept only in the browser tab (`sessionStorage`). Opening `/lobby` without joining sends the student to `/join`.

## Digi, the digital squirrel

- **Originals:** the poses Bash approved are stored untouched in the project files `Digi Squirrel/` folder.
- **App copies:** cleaned transparent WebP copies live in `public/assets/characters/digi/` and are listed in `public/assets/MANIFEST.md`.
- **Expression map:** `src/lib/digiMood.ts` sets which pose each expression uses. Every one of Digi's lines (`src/lib/digiLines.ts`) names an expression, so the right pose shows up on every screen automatically.
- **Adding dedicated Encouraging or Celebrating art later:**
  1. Clean the image and save it as `digi-<pose>-<width>.webp` in `public/assets/characters/digi/`.
  2. Add it to `DIGI.poses` in `src/lib/assets.ts`.
  3. Point the mood at it in `MOOD_POSE`.
- **Old robot:** the robot files (`public/assets/characters/digi-standing-*.webp` and the `Leo Robot/` originals) are kept but no longer used.

## Touch and readability rules

- Hover effects only run with a mouse or trackpad. Every control also has a pressed state for touch.
- **Not ready yet:** a disabled button looks flat grey. Tapping it gives a small shake instead of doing nothing.
- No student-facing text is smaller than 20px.
- **Fonts:** Fredoka for titles, world names and numbers; Nunito Sans for body text, Digi's dialogue and buttons. Body text is regular weight, only titles and controls are heavy.
- **Depth:** one dark outline, a solid bottom edge and one soft shadow. No glows, glass or gradients (design system Appendix A).
- **Tested sizes:** visible page sizes, after browser bars, on these devices:
  - iPad mini, iPad (10th gen), iPad Pro 11 and iPad Pro 13, in portrait and landscape.
  - Chromebooks at 1366×768, 1280×800 and 1536×864.
  - A 1920×1080 desktop.

## Room links and QR codes

- Room codes are 6 digits, shown as `482 913`. Rules live in `src/lib/validation.ts`.
- `src/lib/roomLink.ts` builds the student link for a QR code: `buildRoomLink("482913", origin)` → `https://<site>/join?room=482913`. A future teacher dashboard only needs to turn that string into a QR image.
- `readRoomParam()` reads the `room` value and tolerates spaces and dashes (`482-913`, `482 913`).

## Digi's voice (optional)

All of Digi's lines are always shown as text. Recorded audio can be added later without code changes beyond one list: see `public/audio/digi/README.md`. Until a clip exists, no speaker button or sound toggle is shown. Browser text-to-speech is not used.

## What works now and what needs the backend

| Feature | Now | Needs backend later |
|---|---|---|
| Room code entry (keypad, keyboard, paste) | Works | Checking that the room really exists |
| Room link `/join?room=…` | Works | QR images, generated in the teacher dashboard |
| Name and explorer choice | Works (kept in the tab) | Saving the player to the room |
| Lobby, Digi and explorer taps, Leave dialog | Works | Filling "Your crew" with real classmates |
| "Waiting for your teacher" | Shown | Teacher pressing Start to move everyone into World 1 |
| World states (ready / locked / completed style) | Shown on the landing | Unlocking worlds and saving found stars |
| Cyber Stars 0/4 | Shown | Real star count per student |
| Digi recorded voice | System ready, no clips yet | Only the 14 audio files |

## Project structure

```
public/audio/digi/        place for Digi's recorded clips (see README there)
public/assets/            processed copies of the approved images (see MANIFEST.md)
  characters/             transparent WebP cut-outs (512 / 1024 wide)
  backgrounds/            world backgrounds (640 / 1366 / 1920 / 2752 WebP + 1920 JPEG)
src/
  app/                    Next.js routes: /, /join, /lobby; global CSS; fonts
  styles/tokens.css       design tokens (colours, type, spacing, radius, elevation, motion)
  lib/
    assets.ts             registry of Digi, the 4 avatars and the 4 worlds
    player.tsx            join details (React context + sessionStorage)
    validation.ts         room code (6 digits) and nickname rules
    roomLink.ts           room link builder / reader (QR-ready)
    digiLines.ts          Digi's 12 lines and their audio file names
    sound.tsx             optional recorded-voice player (off until clips exist)
  components/
    ui/                   Button, Icon, Dialog, SpeakerButton, SoundToggle, TextField
    game/                 NumberKeypad, CodeSlots, PortalRing, CyberStar, LockBadge, StarCounter
    characters/           Digi, TappableDigi, TappableExplorer, LobbyStage, SpeechBubble, headshots, PlayerBadge
    layout/               AdventureFrame, AdventureBackdrop, GameHeader, Wordmark, WorldStrip, StepDots
    screens/              WelcomeScreen, JoinScreen, LobbyScreen
```

## Fonts and icons

- Fredoka (headings, buttons) and Nunito (body) are self-hosted through `@fontsource`, so they work on school networks that block Google Fonts.
- Interface icons are Material Symbols Rounded (weight 600). Only the icons in use are bundled, in `src/components/ui/iconPaths.ts`.

## Supabase

Phase 1 does not connect to Supabase. When it is needed:

1. Copy `.env.example` to `.env.local`.
2. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase → Project Settings → API.

Never put the `service_role` key in a `NEXT_PUBLIC_` variable or in frontend code. `.env*` files are git-ignored.

## Original artwork

The original uploads (in the project files `Digi Squirrel/`, `Leo Robot/`, `Students Charcters/` and `World Background/` folders) are never edited. `public/assets/MANIFEST.md` maps each processed file to its original.
