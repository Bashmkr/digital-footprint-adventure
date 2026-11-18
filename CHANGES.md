# What changed: polish pass (18 Nov 2026)

A focused polish of the map, Digi's reactions, the World Introduction screens, the reward moment and sound. No missions were built. No screens were rebuilt and the visual identity is the same. The landing, join, Lobby, room codes and progress rules work exactly as before. Nothing changed in the backend, the database or Supabase.

## How to update your website

1. Unzip `digital-footprint-adventure.zip`. Replace your old project folder with it, or copy the new and changed files listed below over your copy.
2. In the project folder, run `npm install` and then `npm run build`. No new packages were added.
3. Deploy the same way you did before.

No new settings or environment variables are needed.

## How to try it

- Join, open **`/lobby?preview=1`** and tap **Teacher started (preview)** to reach the map.
- Open Footprint Forest, tap **Start Mission**, then **Finish mission (preview)**. The map plays the full reward: celebration, Continue, the star flying to the counter, and Privacy Castle unlocking.
- Visit each world's introduction after unlocking it to see its own look.

## Summary

### 1. Map
- No frame and no side margins. The header (logo, player, Cyber Stars, sound) floats over the sky, so the artwork gets the whole screen.
- Landscape iPads and Chromebooks: the map is as big as it can be without cropping.
- Portrait iPads: the map fills the height and the child swipes sideways. It opens on Digi's island and glides to the next island after an unlock. Digi's dialogue sits under the map.
- The artwork is still untouched. Every island tap area, plaque, lock and star still lines up (checked to within 1px at all 12 sizes).

### 2. Digi's reactions
- One reaction table for the whole game: **Happy** when a world opens, **Excited** when a Cyber Star is earned, **Thinking** for challenges and locked islands, **Encouraging** after a wrong answer ("Good try! Let's look again. You can do it!"), **Celebrating** for all 4 stars. The challenge and wrong-answer reactions are ready for the missions.
- Each World Introduction greets with a different pose, so Digi isn't the same on every screen.
- 7 new Digi lines (33 in total).

### 3. World Introductions
Each world uses its own environment art plus:
- **World 01 Footprint Forest:** "A magical digital forest", green footprint markers, Digi Excited.
- **World 02 Privacy Castle:** "A castle with magic shields", purple shield markers, card on the left so the castle shows, Digi Happy.
- **World 03 Password Mountain:** "A snowy mountain fortress", padlock markers, Digi Thinking.
- **World 04 Cyber Hero Island:** "A bright island of the future", star markers, card on the left, Digi Celebrating.
- The "World 0X" tag is filled with the world colour, and tapping Digi gives a line about that world first.

### 4. Reward
1. "Cyber Star found!" celebration: a big star with turning rays and sparkles, Digi Excited, and one **Continue** button.
2. The star flies into the Cyber Stars counter, which bounces up by one.
3. The next island's lock pops off, the island fades from grey to colour, and Digi walks over and says "You did it! A new island is open!".
4. The map is ready to play again. After the last world, Digi celebrates all 4 stars.

With reduced motion turned on, the same steps happen without movement.

### 5. Sound
- One sound system for button taps, back, keypad keys, "not yet" taps, locked islands, Digi taps, the star, the unlock and the celebration.
- Sounds are soft, short tones made in the browser, so no files are needed. Real sound files can replace any of them later (see `public/audio/sfx/README.md`).
- The speaker button now shows on every screen. It mutes everything, including Digi's voice, and is remembered for the browser tab.

## New files
- `src/lib/sfx.ts`: the sounds
- `src/lib/digiReactions.ts`: Digi's reaction table
- `src/components/game/RewardOverlay.tsx` and `.module.css`: the celebration
- `src/components/game/FlyingStar.tsx`: the star flight
- `src/components/game/WorldMarker.tsx`: footprint, shield, lock and star markers
- `public/audio/sfx/README.md`

## Changed files
- Map: `IslandMap.tsx` and `.module.css`, `MapScreen.tsx`, `mapArt.ts` (plaque and dialogue positions), `AdventureFrame`, `GameHeader`, `StarCounter`
- World intros: `WorldIntroScreen.tsx` and `.module.css`, `worldContent.ts`
- Sound and reactions: `sound.tsx`, `SoundToggle.tsx`, `Button.tsx`, `NumberKeypad.tsx`, `DigiReactions.tsx`, `TappableExplorer.tsx`, `WelcomeScreen.tsx`, `digiLines.ts`
- Docs: `README.md`, `public/audio/digi/README.md`

## Tests
1,572 of 1,572 checks passed at 12 iPad and Chromebook sizes. Screenshots, before-and-after sheets and the full results are in `polish-pass-screenshots/` in the project files. The design system is now v2.4 (Appendix C).
