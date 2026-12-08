/** URL of a portrait in public/portraits, prefixed with the base path (e.g. /materia-vui/ on GitHub Pages). */
export const portrait = (name: string): string => `${import.meta.env.BASE_URL}portraits/${name}.png`;
