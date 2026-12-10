export const READER_THEME_KEY = "kage:reader-theme";

export const readerThemes = [
  { id: "night", label: "Gelap" },
  { id: "paper", label: "Kertas" },
];

const isTheme = (id) => readerThemes.some((theme) => theme.id === id);

export function readReaderTheme() {
  try {
    const stored = window.localStorage.getItem(READER_THEME_KEY);
    return isTheme(stored) ? stored : "night";
  } catch {
    return "night";
  }
}

export function saveReaderTheme(id) {
  if (!isTheme(id)) return;
  try {
    window.localStorage.setItem(READER_THEME_KEY, id);
  } catch {
    // Storage may be blocked; the choice then lasts for this visit only.
  }
}

export const TEXT_SIZE_KEY = "kage:text-size";
export const textSizes = [
  { id: "small", label: "Teks kecil", glyph: "A", scale: 0.8 },
  { id: "medium", label: "Teks sedang", glyph: "A", scale: 1 },
  { id: "large", label: "Teks besar", glyph: "A", scale: 1.25 },
];

export function readTextSize() {
  try {
    const stored = window.localStorage.getItem(TEXT_SIZE_KEY);
    return textSizes.some((size) => size.id === stored) ? stored : "medium";
  } catch {
    return "medium";
  }
}

export function storeTextSize(size) {
  try {
    window.localStorage.setItem(TEXT_SIZE_KEY, size);
  } catch {
    // Storage can be unavailable (private mode); the choice simply won't persist.
  }
}

/** The next size up (1) or down (-1), stopping at either end. */
export function stepTextSize(id, direction) {
  const index = textSizes.findIndex((size) => size.id === id);
  const from = index === -1 ? 1 : index;
  return textSizes[Math.min(textSizes.length - 1, Math.max(0, from + direction))].id;
}
