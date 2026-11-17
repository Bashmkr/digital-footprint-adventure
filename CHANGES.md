# What changed: art-direction pass (17 Nov 2026)

A visual refinement only. Every screen, line of text, button, room-code rule and the navigation work exactly as before. Nothing changed in the backend, the database or Supabase.

## How to update your website

1. Unzip `digital-footprint-adventure.zip`. Replace your old project folder with it, or copy the changed files listed below over your copy.
2. In the project folder, run `npm install` (one new font package: `@fontsource/nunito-sans`) and then `npm run build`.
3. Deploy the same way you did before.

No new settings or environment variables are needed.

## Summary

- **Typography:**
  - Fredoka for titles, world names and numbers.
  - Nunito Sans (new) for body text, Digi's dialogue and buttons.
  - Only titles and controls are heavy. Body text is regular weight.
- **Less "AI look":** no neon glow, glass blur, glossy highlights, gradient fills or rainbow rings.
  - Depth now comes from one dark outline, a solid bottom edge and one soft shadow.
  - Panels are warm paper.
- **Environment:**
  - The background is the Footprint Forest artwork, softly blurred, with a dusk tint, a faint footprint trail and a light paper grain.
  - One warm light sits behind Digi's portal.
  - Digi and the explorers cast a soft shadow on the ground.
- **Buttons** feel like game controls: they press down onto their edge, and lift slightly on mouse hover. Disabled buttons look pressed in and grey.
- **World cards** are now arched doorways in each world's colour, with a name plaque.
  - World 1 has a "Start here" tag and a warm ring light.
  - Locked worlds are dimmed with a lock.
- **Dialogue:** Digi's speech is a game-style dialogue panel with a nameplate showing Digi's face and name.
- **HUD:** the top bar no longer has a glass background. The Cyber Stars counter is a solid plaque, quieter than the panels.
- **Keypad, avatar cards, name field and dialogs** use the same paper-and-outline style.
- **Motion:** the background no longer animates. Only Digi's waiting float and the "waiting" dots loop.
- **Tested** on the same 12 iPad and Chromebook sizes: 756 of 756 checks pass.

## Changed files (33)

- `README.md`
- `package-lock.json`
- `package.json`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/characters/AvatarOption.module.css`
- `src/components/characters/DigiHeadshot.module.css`
- `src/components/characters/DigiPortal.module.css`
- `src/components/characters/DigiReactions.module.css`
- `src/components/characters/LobbyStage.module.css`
- `src/components/characters/PlayerBadge.module.css`
- `src/components/characters/SpeechBubble.module.css`
- `src/components/characters/SpeechBubble.tsx`
- `src/components/game/CodeSlots.module.css`
- `src/components/game/NumberKeypad.module.css`
- `src/components/game/PortalRing.module.css`
- `src/components/game/PortalRing.tsx`
- `src/components/game/StarCounter.module.css`
- `src/components/layout/AdventureBackdrop.module.css`
- `src/components/layout/AdventureBackdrop.tsx`
- `src/components/layout/GameHeader.module.css`
- `src/components/layout/StepDots.module.css`
- `src/components/layout/Wordmark.module.css`
- `src/components/layout/WorldStrip.module.css`
- `src/components/layout/WorldStrip.tsx`
- `src/components/screens/JoinScreen.module.css`
- `src/components/screens/LobbyScreen.module.css`
- `src/components/screens/WelcomeScreen.module.css`
- `src/components/ui/Button.module.css`
- `src/components/ui/Dialog.module.css`
- `src/components/ui/SoundToggle.module.css`
- `src/components/ui/TextField.module.css`
- `src/styles/tokens.css`

## Docs

- Design system updated to v2.2 (`design-system/DIGITAL_FOOTPRINT_DESIGN_SYSTEM.md`, new Appendix A).
- Screenshots and before/after sheets: `art-direction-screenshots/`.
