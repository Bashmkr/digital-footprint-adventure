# What changed: teacher password (30 Nov 2026)

- **Teachers only:** the teacher room and the certificates page now need a password. Students who type `/teacher` see a "Teachers only" page and cannot go further.
- **Hidden button:** the **Teacher** button on the home screen shows only on the teacher's device after signing in. **Sign out** is on the teacher page.
- **Set it up once:** add `TEACHER_PASSWORD` in Vercel → Settings → Environment Variables, then redeploy.

# What changed: Digi Badge logo (30 Nov 2026)

- The game's logo is now the **Digi Badge** (Digi on teal, a yellow ring and a trail of footprints). It shows in the header of every screen and as the browser tab and home-screen icon. Logo files for other uses are in project files `logo-final/`.

# What changed: winner certificates (30 Nov 2026)

- **Print certificates:** after **End game**, the winners screen has a **Print certificates** button. It opens ready-to-print A4 certificates (one per page) for the top 3, with the Riyadh Schools Al Malqa logo, the student's name, 1st/2nd/3rd place, their stars and time, the date, Digi, and a line for the teacher's signature. **Everyone** prints a Cyber Hero certificate for the whole class.
- **Fix a name:** tap the name on a certificate and type it correctly before printing. The fix is saved on this device.
- **Past rooms:** every finished room is saved on the teacher's device, so its winners can be reopened later from **Teacher → Past winners and certificates** (even after the room is deleted from the server).

# What changed: live class mode, like Kahoot (29 Nov 2026)

Teachers can now run the game live with their class: create a room, students join at the same time with the code, and the teacher sees who finished, who is still playing and who was fastest. Without Supabase settings the game works exactly as before (students start on their own).

## How the teacher uses it

1. Open the website and tap **Teacher** (or go to `/teacher`), then **Create a room**.
2. Show the big 6-digit code, the QR code or the link on the board.
3. Students join with the code, type a name and pick an explorer. They wait in the Lobby ("Waiting for your teacher") and can see their classmates arrive. The teacher sees each name appear and can remove one with the x.
4. Press **Start**: every student goes to the map together.
5. The live dashboard ranks the class: finished students first by their time, then everyone else by progress. Each row shows a 16-step progress bar, where the student is (for example "World 02: mission 3") and their stars. Late students can still join.
6. Press **End game** to show the podium, "Our Cyber Heroes!", with the full ranking.

## Turn it on (once)

1. Create a free Supabase project.
2. Supabase → SQL Editor → New query: paste all of `supabase/live-class.sql` and press Run.
3. Supabase → Project Settings → API: copy the **Project URL** and the **anon public** key (never the service_role key).
4. Vercel → your project → Settings → Environment Variables: add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then redeploy.

## Safety

No student accounts. Only the nickname and game progress are stored, and rooms are deleted after 2 days. Nobody can change the data directly: the teacher's actions need the room's secret key, and each student can only update their own progress.

## Checked

- Live mode with a teacher and 3 students at once: 16 of 16 checks passed on two laptop sizes with tablet-sized students (wrong code, duplicate name, waiting room, Start, live ranking, finish time, podium, refresh keeps results, no errors). This used a built-in test server; the real Supabase connection is tested once the project keys are added.
- The normal game without Supabase: 16 of 16 checks passed.

# What changed: the complete game, all 4 worlds (29 Nov 2026)

The whole Digital Footprint Adventure is now playable from start to finish: Lobby, map, all four worlds, a Cyber Star for each, and a Cyber Hero award at the end. Students play on their own (no teacher start needed), and progress is saved on the device. The landing, join, map and World Introduction screens look and work as before. Nothing changed in the backend or Supabase.

## How to update your website

1. Unzip `digital-footprint-adventure.zip` and replace your old project folder (or copy the changed files below over it).
2. Run `npm install`, then `npm run build`. No new packages.
3. Deploy as before. No new settings or environment variables.

To try it on your computer: `npm install`, `npm run build`, `npm run start`, then open http://localhost:3000.

## What students play

Every world has the same shape: story, Mission 1, Mission 2, Mission 3, Final Challenge, restore celebration, Cyber Star, next world opens. Wrong answers never cost anything: Digi gives a gentle hint ("Try again, Cyber Explorer!", "Almost there!", "Let's look carefully!") and the child tries again. No timers.

- **World 01 Footprint Forest:** as before, with your updated trail answers ("Yes, your online activity may be recorded.", "No, not by itself.", "Yes.") and final questions 2 and 3. When the forest is restored, glowing footprints walk back in, light rays turn and leaves drift down over the Ancient Tree.
- **World 02 Privacy Castle:** Private or Public? (drag 7 cards: OK to share with a grown-up's OK, or Keep private), The Sharing Shield (5 safe-sharing choices), Build the Privacy Shield (tap the 3 safe actions to collect shield pieces), Restore the Shields (your 3 questions). Shields rise over the castle at the end.
- **World 03 Password Mountain:** Strong or Weak? (sort the 5 pretend passwords), Strengthen the Gate (tap the 4 things that make tom, 1111 and dog stronger), Password Safety (5 choices), Unlock the Gates (your 3 questions). The big lock opens. Students never type or create a password.
- **World 04 Cyber Hero Island:** Kind or Unkind? (6 cards), The Digital Hero Choices (5 choices), Build Your Hero Reputation (tap the 6 hero actions to light the city), Power the Island (your 3 questions). City lights switch on.
- **Cyber Hero award (`/hero`):** after the 4th star, Digi celebrates with confetti, the award shows the student's name and all 4 stars, and each world has a **Replay** button. The finished map also shows a **My Cyber Hero Award** button.

## Other changes

- **Lobby:** the student taps **Start Adventure** (or **Continue Adventure** when they have stars). The "Waiting for your teacher" step and the empty "Your crew" seats are gone, because there is no teacher connection yet. The Lobby star counter now shows the real stars.
- **Saving:** stars and the current mission are saved on the device for each student (room code + nickname), so a refresh or closing the browser keeps them, and classmates sharing a Chromebook keep their own stars. Progress does not move between devices (there is no backend).
- **Replay:** any finished world can be played again from the map, its intro (**Play Again**) or the award. Replays earn no extra star.
- **Drag and drop** still has the tap alternative: tap the card, then tap a box (or tap a box straight away).
- **Removed:** the "coming soon" mission screen and the Lobby's preview-only start button. Preview mode (`?preview=1`) still adds **Skip (preview)** in every world for testing.
- **Pictures:** activity pictures use the app's rounded icon set on coloured discs, as in World 01. Worlds 02 to 04 use their approved world artwork. No new characters or stock images.

## New files
- `src/lib/missions/privacyCastle.ts`, `passwordMountain.ts`, `cyberHeroIsland.ts` (all words and answers) and `castleLines.ts`, `mountainLines.ts`, `islandLines.ts` (128 new Digi lines)
- `src/components/game/RestoreEffect.tsx` (the restore celebrations), `src/components/game/MissionToken.tsx` (shield pieces, keys, city lights)
- `src/components/screens/CyberHeroScreen.tsx`, `src/app/hero/page.tsx`
- `src/lib/storage.ts` (saving on the device)

## Changed files
- `src/lib/missions/footprintForest.ts`, `forestLines.ts`, `types.ts`, `index.ts`, `missionProgress.ts`
- `src/components/missions/DiscoverGrid.tsx`, `TrailQuiz.tsx`, `ChallengeQuiz.tsx`, `SortDeck.tsx`, `MissionPanels.tsx`, `MissionShell.tsx` (each world's words, tokens and layout)
- `src/components/screens/WorldMissionScreen.tsx`, `LobbyScreen.tsx`, `MapScreen.tsx`, `src/components/layout/AdventureFrame.tsx`
- `src/lib/progress.tsx`, `player.tsx`, `sound.tsx`, `digiLines.ts`, `src/components/ui/iconPaths.ts` (43 new pictures)
- `src/app/world/[worldId]/mission/page.tsx`, `README.md`
- Removed: `src/components/screens/MissionSoonScreen.tsx`

## Tests
Screenshots of every world at all five sizes are in `full-game-screenshots/` in the project files.

---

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
