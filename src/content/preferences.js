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
