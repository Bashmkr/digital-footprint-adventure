# What changed: island map and world screens (17 Nov 2026)

The main Adventure World Map is built on your uploaded map artwork, plus a World Introduction screen for each island. Missions are not built yet. Start Mission opens a "coming soon" screen. The landing, join, Lobby and room codes work exactly as before. Nothing changed in the backend, the database or Supabase.

## How to update your website

1. Unzip `digital-footprint-adventure.zip`. Replace your old project folder with it, or copy the new and changed files listed below over your copy.
2. In the project folder, run `npm install` and then `npm run build`. No new packages were added this time.
3. Deploy the same way you did before.

No new settings or environment variables are needed.

## How to try it

- Join as usual, then open **`/lobby?preview=1`**. Tap **Teacher started (preview)** in the corner to open the map. For now this button stands in for the teacher's Start, which needs the backend.
- On a mission screen, **Finish mission (preview)** marks that world finished, so you can watch the next island unlock and the stars fill up.
- Preview stays on for that browser tab. `?preview=0` turns it off. Students never see these buttons.

## Summary

- **Map (`/map`):** your artwork is untouched and never cropped. It keeps its shape and fits every iPad and Chromebook screen.
  - Each island has its own tap area that follows its outline. Taps on the sea do nothing.
  - **Open island:** a yellow ring light, a green play marker, and Digi standing next to it.
  - **Locked islands:** grey with a padlock. Tapping one makes Digi say which world to finish first.
  - **Finished islands:** a gold star appears, and the painted footprints to the next island light up step by step. Digi walks to the next island.
  - Name plaques show the number, the name, and a star or lock. Small sea sparkles twinkle.
  - When all 4 are finished, Digi says "You found all 4 Cyber Stars! You are a Cyber Hero!"
- **World Introduction (`/world/footprint-forest` and the other three):**
  - The world's own background in full colour.
  - "World 01" and the title.
  - Digi's welcome, one learning goal, and three topics from your plan.
  - **Start Mission** and **Back to Map**.
- **Progress:** World 1 is open from the start. Each world opens when the one before it is finished, and each finished world gives one Cyber Star. Progress is kept in the browser tab with the student's name. Saving it per student comes with the backend.
- **Artwork and logic are separate.** All positions on the map live in one file, `src/lib/mapArt.ts`, as percentages of the picture. To use new map art, replace the picture and update those numbers. See the README section "Island map: artwork and logic are separate".
- **Digi:** 12 new lines (26 in total), all ready for recorded audio later.
- **Tested** on the same 12 iPad and Chromebook sizes: 1,248 of 1,248 checks pass. The tests also check that every island layer lines up with the artwork to within 1px.

## New files (23)

- `public/assets/map/masks/cyber-hero-island.png`
- `public/assets/map/masks/footprint-forest.png`
- `public/assets/map/masks/password-mountain.png`
- `public/assets/map/masks/privacy-castle.png`
- `public/assets/map/world-map-1280.webp`
- `public/assets/map/world-map-1672.jpg`
- `public/assets/map/world-map-1672.webp`
- `public/assets/map/world-map-640.webp`
- `src/app/map/page.tsx`
- `src/app/world/[worldId]/mission/page.tsx`
- `src/app/world/[worldId]/page.tsx`
- `src/components/map/IslandMap.module.css`
- `src/components/map/IslandMap.tsx`
- `src/components/screens/MapScreen.module.css`
- `src/components/screens/MapScreen.tsx`
- `src/components/screens/MissionSoonScreen.module.css`
- `src/components/screens/MissionSoonScreen.tsx`
- `src/components/screens/WorldIntroScreen.module.css`
- `src/components/screens/WorldIntroScreen.tsx`
- `src/lib/mapArt.ts`
- `src/lib/preview.ts`
- `src/lib/progress.tsx`
- `src/lib/worldContent.ts`

## Changed files (11)

- `README.md`
- `public/assets/MANIFEST.md`
- `public/audio/digi/README.md`
- `src/app/layout.tsx`
- `src/components/characters/SpeechBubble.tsx`
- `src/components/layout/AdventureBackdrop.module.css`
- `src/components/layout/AdventureBackdrop.tsx`
- `src/components/layout/AdventureFrame.tsx`
- `src/components/screens/LobbyScreen.module.css`
- `src/components/screens/LobbyScreen.tsx`
- `src/lib/digiLines.ts`

## Docs

- Design system v2.3 (new Appendix B: island map and world screens).
- Screenshots and overview images: `island-map-screenshots/`.
- Your original map is kept untouched in `World Map/digital-footprint-world-map.png`.
