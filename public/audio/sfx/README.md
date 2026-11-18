# UI and reward sounds (optional files)

The app makes its own soft tones for every sound, so this folder can stay empty.

To use a real sound instead of a tone:

1. Save a short, quiet file here (MP3 works everywhere), for example `star.mp3`.
2. In `src/lib/sfx.ts`, add `file: "/audio/sfx/star.mp3"` to that sound in `SFX`.

Sound ids: `press`, `back`, `key`, `nope`, `locked`, `digi`, `star`, `unlock`, `celebrate`.
If the file is missing or fails to play, the built-in tone plays instead. The header's speaker button mutes everything.
