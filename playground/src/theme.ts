export type CornerKey = 'tl' | 'tr' | 'bl' | 'br';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export type CornerColors = Record<CornerKey, RgbColor>;

export interface ThemePreset {
  id: string;
  label: string;
  corners: CornerColors;
}

export const STORAGE_KEY = 'materia-vui:window-corners';

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'classic',
    label: 'Classic Blue',
    corners: {
      tl: { r: 0, g: 0, b: 176 },
      tr: { r: 0, g: 0, b: 128 },
      bl: { r: 0, g: 0, b: 80 },
      br: { r: 0, g: 0, b: 32 },
    },
  },
  {
    id: 'mako',
    label: 'Mako Green',
    corners: {
      tl: { r: 0, g: 116, b: 88 },
      tr: { r: 0, g: 84, b: 66 },
      bl: { r: 0, g: 52, b: 40 },
      br: { r: 0, g: 24, b: 18 },
    },
  },
  {
    id: 'crimson',
    label: 'Shinra Crimson',
    corners: {
      tl: { r: 148, g: 22, b: 40 },
      tr: { r: 110, g: 16, b: 32 },
      bl: { r: 68, g: 8, b: 20 },
      br: { r: 32, g: 4, b: 10 },
    },
  },
  {
    id: 'amethyst',
    label: 'Midgar Purple',
    corners: {
      tl: { r: 92, g: 28, b: 148 },
      tr: { r: 66, g: 18, b: 112 },
      bl: { r: 40, g: 10, b: 72 },
      br: { r: 18, g: 4, b: 36 },
    },
  },
  {
    id: 'midnight',
    label: 'Midnight Dark',
    corners: {
      tl: { r: 36, g: 38, b: 54 },
      tr: { r: 24, g: 26, b: 38 },
      bl: { r: 16, g: 18, b: 28 },
      br: { r: 6, g: 7, b: 12 },
    },
  },
  {
    id: 'gold',
    label: 'Gold Saucer',
    corners: {
      tl: { r: 138, g: 100, b: 16 },
      tr: { r: 104, g: 74, b: 12 },
      bl: { r: 64, g: 44, b: 6 },
      br: { r: 30, g: 20, b: 2 },
    },
  },
];

function hex(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, '0');
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

export function cornersToCss(corners: CornerColors): string {
  return `:root {\n  --mako-win-tl: ${rgbToHex(corners.tl)};\n  --mako-win-tr: ${rgbToHex(corners.tr)};\n  --mako-win-bl: ${rgbToHex(corners.bl)};\n  --mako-win-br: ${rgbToHex(corners.br)};\n}`;
}

const sameCorners = (a: CornerColors, b: CornerColors) =>
  (['tl', 'tr', 'bl', 'br'] as const).every((k) => rgbToHex(a[k]) === rgbToHex(b[k]));

export function loadSavedCorners(): { themeId: string; corners: CornerColors } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CornerColors;
      if (parsed?.tl && parsed?.tr && parsed?.bl && parsed?.br) {
        const matched = THEME_PRESETS.find((p) => sameCorners(p.corners, parsed));
        return { themeId: matched ? matched.id : 'custom', corners: parsed };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { themeId: 'classic', corners: THEME_PRESETS[0].corners };
}
