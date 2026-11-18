# What changed: World 01 art, Batch 1 Environments (18 Nov 2026)

The illustrated forest background you uploaded now sits behind the World 01 story and Missions 1 to 3, on Chromebook and iPad in both orientations. It starts faded and regains colour as missions are finished, as before. Gameplay, questions, scoring, saving and progression are unchanged. The Final Challenge now shows your Magical Ancient Tree background (`ff-bg-ancient-tree-*.webp`). The reward screen shows the Ancient Tree in full colour only until the Restored Forest background arrives.

- New files: `public/assets/worlds/footprint-forest/environments/ff-bg-exploration-*.webp` (640, 1366, 1672 wide) and a `.jpg` fallback, `src/lib/missions/forestArt.ts`
- Changed files: `src/lib/missions/types.ts`, `src/lib/missions/footprintForest.ts`, `src/components/screens/WorldMissionScreen.tsx`
- Update the same way: unzip, `npm install`, `npm run build`, deploy. No new settings.

# What changed: World 01 Footprint Forest gameplay (18 Nov 2026)

World 01 is now fully playable, from entering Footprint Forest to earning the first Cyber Star and unlocking Privacy Castle. Worlds 02 to 04 still show "coming soon". The landing, join, Lobby, room codes, map and World Introduction screens work as before. Nothing changed in the backend, the database or Supabase.

## How to update your website

1. Unzip `digital-footprint-adventure.zip`. Replace your old project folder with it, or copy the new and changed files listed below over your copy.
2. In the project folder, run `npm install` and then `npm run build`. No new packages were added.
3. Deploy the same way you did before.

No new settings or environment variables are needed.

## How to play it

Join, open `/lobby?preview=1`, tap **Teacher started (preview)**, tap Footprint Forest on the map, then **Start Mission**. In preview mode a **Skip (preview)** button in the mission bar finishes the current mission, which helps teachers check the later missions quickly. Students never see it.

## The game

The forest starts faded: the magic footprints have gone. Every finished mission brings more colour back, and the last challenge restores the whole forest. A trail of four footprints shows where the student is. Digi stays on screen and reacts: thinking during each task, happy for right answers, supportive with a hint for wrong ones, excited when a mission is done, and celebrating at the end.

1. **Story:** "The footprints are gone!" and **Let's go!**
2. **Mission 1, Footprint Detective (click to discover):** six big picture tiles. The three online activities turn over to show glowing footprints. The offline ones wobble and get a "Not online" tag.
3. **Mission 2, Sort the Footprints (drag and drop):** one card at a time and two baskets, **Active** (things you choose to do online) and **Passive** (saved about your online activity automatically). Students drag with a mouse or finger, or tap a basket. A wrong basket sends the card back with a hint. Neither basket is presented as good or bad.
4. **Mission 3, Follow the Digital Trail (scenario choices):** your four questions, word for word, as signposts along a forest path. Each right answer lights the next stretch and Digi hops along.
5. **Final Challenge, Restore the Forest:** your three questions, each with three leaf answers. Each right answer lights a magic light and brightens the forest.
6. **Reward:** "Cyber Star earned!" with Digi celebrating and "Amazing Job, Cyber Explorer! You earned your first Cyber Star!". **Collect Star** sends the star into the Cyber Stars counter (0 → 1). Then "Privacy Castle is open!" appears with its padlock dropping off, and the student chooses **Explore the Map** or **Go to Privacy Castle**. The map then shows the castle unlocking, without a second celebration.

- **Fair play:** wrong answers never cost anything. Students simply try again. There are no timers.
- **Saving:** if a student goes back to the map in the middle, they return to the start of the same mission. Finishing saves the world and the star with their existing progress. Playing the world again earns no extra star.
- **Fits the screen:** every mission screen fits exactly on Chromebook 1366×658 and on every iPad size, in landscape and portrait.
- **Pictures:** no illustrations were uploaded for the activities, so the tiles and cards use the app's rounded icon set as picture symbols on coloured discs. No new artwork was made. If you upload illustrations, they can be swapped in through one content file (`src/lib/missions/footprintForest.ts`).
- **Built for reuse:** the six mission parts (frame, progress trail, discover grid, sorting deck, trail, final challenge) read their words from a content file, so Worlds 02 to 04 can reuse them.

## New files
- `src/lib/missions/`: `types.ts`, `footprintForest.ts` (all World 01 words and answers), `forestLines.ts` (40 new Digi lines), `missionProgress.ts`, `useDigiGuide.ts`, `index.ts`
- `src/components/missions/`: `MissionShell`, `MissionTrail`, `DiscoverGrid`, `SortDeck`, `TrailQuiz`, `ChallengeQuiz`, `MissionPanels` (each with its `.module.css`)
- `src/components/screens/WorldMissionScreen.tsx`
- `src/components/game/Footprint.tsx`

## Changed files
- `src/app/world/[worldId]/mission/page.tsx`: World 01 opens the game; the others keep "coming soon"
- `src/lib/progress.tsx`: a world can be marked as already celebrated; replaying earns no extra star
- `src/components/screens/MapScreen.tsx`: after World 01, the map shows only the unlock
- `src/components/game/RewardOverlay.tsx`: title, line and button can be set
- `src/components/layout/AdventureFrame.tsx`, `AdventureBackdrop.tsx`, `GameHeader.tsx`: fading artwork, one-screen game layout
- `src/lib/digiLines.ts`, `src/lib/sfx.ts` (sounds for right, try again, pick up, drop, footprint and path), `src/components/ui/iconPaths.ts` (activity pictures)
- Docs: `README.md`, `public/audio/digi/README.md`

## Tests
See `world-01-screenshots/ACCEPTANCE_TESTS.md` in the project files. The design system is now v2.5 (Appendix D).
