/**
 * Approved visual assets (DIGITAL_FOOTPRINT_DESIGN_SYSTEM.md §1 and §8).
 * Files in /public/assets are processed copies; original uploads are untouched.
 * See /public/assets/MANIFEST.md for the mapping to the original filenames.
 */

export type CharacterImage = {
  /** 512px-wide WebP, used for normal sizes. */
  small: string;
  /** 1024px-wide WebP, used on large screens and retina displays. */
  large: string;
  /** Pixel size of the trimmed cut-out at 1024 width (for layout ratio). */
  width: number;
  height: number;
};

const character = (name: string, width: number, height: number): CharacterImage => ({
  small: `/assets/characters/${name}-512.webp`,
  large: `/assets/characters/${name}-1024.webp`,
  width,
  height,
});

export const DIGI = {
  name: "Digi",
  alt: "Digi, a friendly silver robot with glowing eyes and a blue backpack",
  image: character("digi-standing", 1024, 1691),
};

export type AvatarId = "explorer-a" | "explorer-b" | "explorer-c" | "explorer-d";

export type Avatar = {
  id: AvatarId;
  /** Spoken/visible label for the picker; students never see "Explorer A". */
  label: string;
  alt: string;
  image: CharacterImage;
  /** Headshot focus inside the cut-out (CSS object-position). */
  headshot: string;
};

/** The 4 approved player avatars (design system §1.2 and §10.2). */
export const AVATARS: readonly Avatar[] = [
  {
    id: "explorer-a",
    label: "Blue hoodie",
    alt: "A smiling boy with glasses and a blue hoodie, waving",
    image: character("explorer-a", 1024, 1797),
    headshot: "50% 12%",
  },
  {
    id: "explorer-b",
    label: "Purple jacket",
    alt: "A smiling girl with goggles, a ponytail and a purple jacket",
    image: character("explorer-b", 1024, 1489),
    headshot: "45% 18%",
  },
  {
    id: "explorer-c",
    label: "Orange sweater",
    alt: "A happy girl with curly hair, glasses and an orange sweater, holding a game controller",
    image: character("explorer-c", 1024, 1550),
    headshot: "52% 26%",
  },
  {
    id: "explorer-d",
    label: "Green hair",
    alt: "A smiling boy with green hair and headphones, holding a laptop",
    image: character("explorer-d", 1024, 1806),
    headshot: "50% 18%",
  },
] as const;

export const getAvatar = (id: string | null | undefined): Avatar | undefined =>
  AVATARS.find((avatar) => avatar.id === id);

export type WorldId = "footprint-forest" | "privacy-castle" | "password-mountain" | "cyber-hero-island";

export type World = {
  id: WorldId;
  name: string;
  accent: string;
  /** Focal point from design system §9.1 (CSS object-position). */
  focus: string;
  thumb: string;
  medium: string;
  large: string;
};

const world = (id: WorldId, name: string, accent: string, focus: string): World => ({
  id,
  name,
  accent,
  focus,
  thumb: `/assets/backgrounds/${id}-640.webp`,
  medium: `/assets/backgrounds/${id}-1366.webp`,
  large: `/assets/backgrounds/${id}-1920.webp`,
});

/** The four worlds, in adventure order (design system §3.1). */
export const WORLDS: readonly World[] = [
  world("footprint-forest", "Footprint Forest", "var(--world-forest)", "52% 60%"),
  world("privacy-castle", "Privacy Castle", "var(--world-castle)", "58% 50%"),
  world("password-mountain", "Password Mountain", "var(--world-mountain)", "62% 55%"),
  world("cyber-hero-island", "Cyber Hero Island", "var(--world-island)", "50% 60%"),
] as const;
