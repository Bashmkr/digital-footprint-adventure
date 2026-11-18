/**
 * Short UI sounds. Each effect can use a recorded file (put it in
 * public/audio/sfx/ and set `file` below); until then a soft built-in tone is
 * played with the Web Audio API, so nothing needs to be downloaded.
 * All sounds are quiet and short (under half a second, except the reward).
 */
export type SfxId = "press" | "back" | "key" | "nope" | "locked" | "digi" | "star" | "unlock" | "celebrate" | "correct" | "oops" | "pickup" | "drop" | "footprint" | "path";

type Tone = {
  /** Notes in Hz, played one after another. */
  notes: number[];
  /** Length of each note (s). */
  step: number;
  wave: OscillatorType;
  /** Peak volume, 0–1 (kept low on purpose). */
  gain: number;
  /** Optional pitch slide per note (multiplier at the end of the note). */
  slide?: number;
};

type Sfx = { file?: string; tone: Tone };

export const SFX: Record<SfxId, Sfx> = {
  press: { tone: { notes: [620], step: 0.07, wave: "sine", gain: 0.07, slide: 1.25 } },
  back: { tone: { notes: [520], step: 0.08, wave: "sine", gain: 0.06, slide: 0.75 } },
  key: { tone: { notes: [700], step: 0.045, wave: "sine", gain: 0.05 } },
  nope: { tone: { notes: [260, 220], step: 0.08, wave: "triangle", gain: 0.06 } },
  locked: { tone: { notes: [330, 262], step: 0.1, wave: "triangle", gain: 0.07 } },
  digi: { tone: { notes: [520], step: 0.1, wave: "sine", gain: 0.07, slide: 1.7 } },
  star: { tone: { notes: [784, 988, 1175, 1568], step: 0.08, wave: "sine", gain: 0.08 } },
  unlock: { tone: { notes: [392, 523, 659, 784], step: 0.09, wave: "triangle", gain: 0.07 } },
  celebrate: { tone: { notes: [523, 659, 784, 1047, 784, 1047], step: 0.11, wave: "triangle", gain: 0.07 } },
  // Missions
  correct: { tone: { notes: [659, 988], step: 0.09, wave: "sine", gain: 0.08 } },
  oops: { tone: { notes: [392, 330], step: 0.12, wave: "sine", gain: 0.05, slide: 0.94 } },
  pickup: { tone: { notes: [480], step: 0.06, wave: "sine", gain: 0.05, slide: 1.3 } },
  drop: { tone: { notes: [560, 840], step: 0.06, wave: "sine", gain: 0.06 } },
  footprint: { tone: { notes: [880, 1175, 1397], step: 0.07, wave: "sine", gain: 0.06 } },
  path: { tone: { notes: [523, 659, 784, 1047], step: 0.08, wave: "sine", gain: 0.06 } },
};

let ctx: AudioContext | null = null;
const files = new Map<string, HTMLAudioElement>();

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function playTone({ notes, step, wave, gain, slide }: Tone) {
  const ac = audioContext();
  if (!ac) return;
  const start = ac.currentTime + 0.01;
  notes.forEach((freq, i) => {
    const t = start + i * step;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(freq * slide, t + step);
    // Soft attack and release so nothing clicks
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.6);
    osc.connect(amp).connect(ac.destination);
    osc.start(t);
    osc.stop(t + step * 1.7);
  });
}

/** Play one UI sound (the caller checks that sound is on). */
export function playSfx(id: SfxId) {
  const sfx = SFX[id];
  if (sfx.file) {
    let a = files.get(sfx.file);
    if (!a) {
      a = new Audio(sfx.file);
      files.set(sfx.file, a);
    }
    a.currentTime = 0;
    a.play().catch(() => playTone(sfx.tone));
    return;
  }
  try {
    playTone(sfx.tone);
  } catch {
    // Audio not available: the game works silently.
  }
}
