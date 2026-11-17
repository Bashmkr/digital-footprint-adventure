# Digital Footprint Adventure

A classroom web game for Grades 1–3. Students help **Digi** the robot find 4 Cyber Stars across four worlds.

**Current phase:** Phase 1, project foundation and student screens (visual only).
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

## Screens (Phase 1)

| Route | Screen | Notes |
|---|---|---|
| `/` | Welcome | Wordmark, Digi, short message with read-aloud, **Join Adventure** button, the four worlds |
| `/join` | Join | Three short steps: room code → name → explorer avatar → **Join Game** |
| `/lobby` | Lobby | Avatar, nickname, room code, "Waiting for your teacher", Digi's message, Leave button |

Join details are kept only in the browser tab (`sessionStorage`). Nothing is sent to a server, and the room code is not checked yet. Opening `/lobby` without joining sends the student to `/join`.

## Project structure

```
public/assets/            processed copies of the approved images (see MANIFEST.md)
  characters/             transparent WebP cut-outs (512 / 1024 wide)
  backgrounds/            world backgrounds (640 / 1366 / 1920 / 2752 WebP + 1920 JPEG)
src/
  app/                    Next.js routes: /, /join, /lobby; global CSS; fonts
  styles/tokens.css       design tokens (colours, type, spacing, radius, elevation, motion)
  lib/
    assets.ts             registry of Digi, the 4 avatars and the 4 worlds
    player.tsx            join details (React context + sessionStorage)
    validation.ts         room code and nickname rules
    speech.ts             optional read-aloud using the browser's speech
  components/
    ui/                   Button, Icon, SpeakerButton, TextField
    characters/           Digi, SpeechBubble, CharacterImage, AvatarOption, AvatarHeadshot, PlayerBadge
    layout/               ScreenShell, Wordmark, WorldStrip, StepDots
    screens/              WelcomeScreen, JoinScreen, LobbyScreen
```

## Fonts and icons

- Fredoka (headings, buttons) and Nunito (body) are self-hosted through `@fontsource`, so they work on school networks that block Google Fonts.
- Interface icons are Material Symbols Rounded (weight 600). Only the 8 icons in use are bundled, in `src/components/ui/iconPaths.ts`.

## Supabase

Phase 1 does not connect to Supabase. When it is needed:

1. Copy `.env.example` to `.env.local`.
2. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase → Project Settings → API.

Never put the `service_role` key in a `NEXT_PUBLIC_` variable or in frontend code. `.env*` files are git-ignored.

## Original artwork

The original uploads (in the project files `Leo Robot/`, `Students Charcters/` and `World Background/` folders) are never edited. `public/assets/MANIFEST.md` maps each processed file to its original.
