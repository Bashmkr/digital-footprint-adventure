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
| `/map` | Island map | The uploaded map artwork with four tappable islands. The open island has a yellow ring light, a play marker and Digi next to it. Locked islands are grey with a lock (tap: Digi says which world to finish first). Finished islands show a star, and the footprints between finished islands light up |
| `/world/<world>` | World Introduction | The world's own artwork, "World 01", the title, Digi's welcome, one learning goal, three topics, **Start Mission** and **Back to Map**. A locked world's link sends you back to the map |
| `/world/footprint-forest/mission` | World 01 gameplay | Story, then 4 missions (Footprint Detective, Sort the Footprints, Follow the Digital Trail, Final Challenge: Restore the Forest), the Cyber Star reward and the choice of map or Privacy Castle |
| `/world/<other world>/mission` | Mission (coming soon) | Placeholder until those worlds are built. In preview mode it also has **Finish mission (preview)** |

World ids: `footprint-forest`, `privacy-castle`, `password-mountain`, `cyber-hero-island`.

Join details and progress are kept only in the browser tab (`sessionStorage`). Opening `/lobby`, `/map` or a world without joining sends the student to `/join`.

### Preview mode (for teachers and testing)

Add `?preview=1` to any link (for example `/lobby?preview=1`). It stays on for that browser tab, and `?preview=0` turns it off. Students never see these buttons.

- The Lobby shows **Teacher started (preview)** in the corner, which opens the map. Later, the teacher's real Start button will do this.
- World 01 shows **Skip (preview)** in the mission bar, which finishes the current mission at once.
- The other worlds' mission screens show **Finish mission (preview)**. It marks the world finished, adds a Cyber Star and unlocks the next island.

## Island map: artwork and logic are separate

- **The artwork** lives in `public/assets/map/`: web copies of the uploaded map, plus one island-shaped mask per island in `masks/`. The original upload is untouched in `World Map/digital-footprint-world-map.png` in the project files.
- **`src/lib/mapArt.ts`** is the only file that knows the picture. It holds the image size and, for each island: its box, its tap outline, and where the name plaque, the lock or star, Digi and his dialogue go. It also holds the painted footprint trail and the sea glints. All positions are percentages of the picture.
- **The map logic** (`src/components/map/IslandMap.tsx`, `src/lib/progress.tsx`) never mentions pixels. To use new map art, replace the image files and masks and update the numbers in `mapArt.ts`. Nothing else changes.
- On landscape screens the map fills as much of the screen as it can without cropping ("contain"), with no frame, and the header floats over the sky. On portrait iPads it fills the height and the child swipes sideways; it opens on Digi's island and Digi's dialogue sits under the map.
- The map always keeps the picture's shape. All overlays sit in a layer exactly the size of the picture, so they stay on their island at every screen size. The tests check this to within 1px.
- **Progress rules** (`src/lib/progress.tsx`):
  - World 1 is open from the start.
  - Each world opens when the one before it is finished.
  - Each finished world gives one Cyber Star.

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

## Sound

- **One switch:** the speaker button in the header turns all sound on or off: button taps, rewards and Digi's voice. It shows on every screen, and the choice is remembered for the browser tab.
- **UI and reward sounds** (`src/lib/sfx.ts`): press, back, keypad key, "not yet" (disabled tap), locked, Digi tap, star, unlock and celebrate. Each is a soft, short tone made in the browser, so no files are needed. To use a real sound instead, put the file in `public/audio/sfx/` and set `file` for that sound in `SFX`. If a file fails to load, the tone plays instead.
- **Buttons** play "press" by default (or "back" for back buttons). Pass `sound={null}` to a `Button` to make it silent, or another sound id to change it.
- **Digi's voice (optional):** all of Digi's lines are always shown as text. Recorded clips can be added later: see `public/audio/digi/README.md`. Browser text-to-speech is not used.

## Digi's reactions

`src/lib/digiReactions.ts` names one line and pose for each game moment, so every screen reacts the same way:

| Moment | Pose | Line |
|---|---|---|
| A world opens | Happy | You did it! A new island is open! |
| A Cyber Star is earned | Excited | Hooray! You found a Cyber Star! |
| All 4 stars | Celebrating | You found all 4 Cyber Stars! You are a Cyber Hero! |
| During a challenge (for missions) | Thinking | Hmm... let's think about this together. |
| A wrong answer (for missions) | Encouraging | Good try! Let's look again. You can do it! |

Each World Introduction also uses its own pose and its own tap line, so Digi does not look the same on every screen.

## World 01: Footprint Forest

All the words, answers and Digi lines are in `src/lib/missions/footprintForest.ts`. The mission components only read that file, so Worlds 02–04 reuse them with their own content file (add it to `WORLD_MISSIONS` in `src/lib/missions/index.ts`).

| Step | Game mechanic | Component |
|---|---|---|
| Story | "The footprints are gone!" card | `StoryCard` |
| Mission 1: Footprint Detective | Click to discover: 6 picture tiles, find the 3 online ones | `DiscoverGrid` |
| Mission 2: Sort the Footprints | Drag and drop (mouse, finger or pen), or tap a basket: Active / Passive | `SortDeck` |
| Mission 3: Follow the Digital Trail | Scenario signposts along a path; each right answer lights a stretch | `TrailQuiz` |
| Final Challenge: Restore the Forest | Three leaf answers per question; each right answer brightens the forest | `ChallengeQuiz` |
| Reward | Celebration, star flies to the counter, Privacy Castle opens, then Explore the Map or Go to Privacy Castle | `RewardOverlay`, `FlyingStar`, `NextChoice` |

- **The forest comes back to life:** the artwork starts faded and gets more colour after every mission, and full colour when the forest is restored.
- **No penalties:** wrong answers get a gentle hint from Digi and the child tries again. No timers, nothing is taken away.
- **Saving:** the mission a student is on is saved in the tab (`dfa.missions`). Leaving for the map and coming back resumes at the start of that mission. Finishing the world saves it in `dfa.progress` and adds the Cyber Star. Playing it again earns no extra star.
- **Pictures:** the activity tiles and cards use the rounded icon set as picture symbols. To use illustrations, add `image: "/assets/…"` to an item in `footprintForest.ts`.

## Reward sequence

When a world without its own missions yet is finished (preview), the map plays: the "Cyber Star found!" celebration (rays, sparkles, Digi Excited, Continue), then the star flies into the Cyber Stars counter, which bounces up by one. Then the next island's lock pops off, the island fades from grey to colour, and Digi walks over and says the new island is open. With reduced motion turned on, the same steps happen without movement.

After World 01 the star is celebrated in the forest, so the map plays only the unlock (no second dialog).

## What works now and what needs the backend

| Feature | Now | Needs backend later |
|---|---|---|
| Room code entry (keypad, keyboard, paste) | Works | Checking that the room really exists |
| Room link `/join?room=…` | Works | QR images, generated in the teacher dashboard |
| Name and explorer choice | Works (kept in the tab) | Saving the player to the room |
| Lobby, Digi and explorer taps, Leave dialog | Works | Filling "Your crew" with real classmates |
| "Waiting for your teacher" | Shown (preview button opens the map) | Teacher pressing Start to move everyone to the map |
| Island map: taps, locks, stars, trail, Digi | Works | — |
| World Introduction screens | Works | — |
| Missions | World 01 playable; Worlds 02–04 "coming soon" | Teacher pause and reveal (approved for later) |
| Progress: locked / open / finished, Cyber Stars | Works in the tab (preview finishes a world) | Saving progress per student, and the teacher moving the class on |
| Digi recorded voice | System ready, no clips yet | Only the 73 audio files |

## Project structure

```
public/audio/digi/        place for Digi's recorded clips (see README there)
public/audio/sfx/         optional sound files to replace the built-in tones
public/assets/            processed copies of the approved images (see MANIFEST.md)
  characters/             transparent WebP cut-outs (512 / 1024 wide)
  backgrounds/            world backgrounds (640 / 1366 / 1920 / 2752 WebP + 1920 JPEG)
  map/                    island map (640 / 1280 / 1672 WebP + 1672 JPEG) and masks/ (one per island)
src/
  app/                    Next.js routes: /, /join, /lobby, /map, /world/[worldId], /world/[worldId]/mission
  styles/tokens.css       design tokens (colours, type, spacing, radius, elevation, motion)
  lib/
    assets.ts             registry of Digi, the 4 avatars and the 4 worlds
    player.tsx            join details (React context + sessionStorage)
    validation.ts         room code (6 digits) and nickname rules
    roomLink.ts           room link builder / reader (QR-ready)
    digiLines.ts          Digi's 73 lines and their audio file names
    digiReactions.ts      which line and pose Digi uses for each game moment
    sfx.ts                UI and reward sounds (soft built-in tones; real files can replace them)
    sound.tsx             one sound switch for UI sounds and Digi's voice (mute remembered per tab)
    mapArt.ts             the island map artwork and every position on it (swap art here)
    progress.tsx          locked / open / finished worlds and Cyber Stars (sessionStorage)
    worldContent.ts       each world's learning goal, topics and Digi lines
    missions/             mission content and logic: types.ts (building blocks), footprintForest.ts (World 01 words,
                          answers and Digi lines), forestLines.ts, missionProgress.ts (resume point), useDigiGuide.ts
    preview.ts            ?preview=1 test mode
  components/
    ui/                   Button, Icon, Dialog, SpeakerButton, SoundToggle, TextField
    game/                 NumberKeypad, CodeSlots, PortalRing, CyberStar, LockBadge, StarCounter,
                          RewardOverlay, FlyingStar, WorldMarker
    characters/           Digi, TappableDigi, TappableExplorer, LobbyStage, SpeechBubble, headshots, PlayerBadge
    layout/               AdventureFrame, AdventureBackdrop, GameHeader, Wordmark, WorldStrip, StepDots
    map/                  IslandMap (islands, plaques, locks, stars, trail, Digi)
    missions/             MissionShell, MissionTrail, DiscoverGrid, SortDeck, TrailQuiz, ChallengeQuiz, MissionPanels
    screens/              WelcomeScreen, JoinScreen, LobbyScreen, MapScreen, WorldIntroScreen, WorldMissionScreen, MissionSoonScreen
```

## Fonts and icons

- Fredoka (titles) and Nunito Sans (body, dialogue, buttons) are self-hosted through `@fontsource`, so they work on school networks that block Google Fonts.
- Interface icons are Material Symbols Rounded (weight 600). Only the icons in use are bundled, in `src/components/ui/iconPaths.ts`.

## Supabase

Phase 1 does not connect to Supabase. When it is needed:

1. Copy `.env.example` to `.env.local`.
2. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from Supabase → Project Settings → API.

Never put the `service_role` key in a `NEXT_PUBLIC_` variable or in frontend code. `.env*` files are git-ignored.

## Original artwork

The original uploads (in the project files `Digi Squirrel/`, `Leo Robot/`, `Students Charcters/` and `World Background/` folders) are never edited. `public/assets/MANIFEST.md` maps each processed file to its original.
