import { availableChapters, readingMinutes } from "./chapters.js";

export function readingSummary(readIds, list = availableChapters) {
  const readIdSet = new Set(readIds);
  const done = list.filter((chapter) => readIdSet.has(chapter.id)).length;
  const minutesLeft = list
    .filter((chapter) => !readIdSet.has(chapter.id))
    .reduce((total, chapter) => total + readingMinutes(chapter), 0);

  return { done, total: list.length, minutesLeft };
}

/** The line above the chapter list once something has been finished. */
export function progressLine({ done, total, minutesLeft }) {
  if (done >= total) return `Semua ${total} bab selesai dibaca`;
  return `${done} dari ${total} bab selesai · sekitar ${minutesLeft} menit lagi`;
}

/** One word about a chapter: not out yet, finished, newest, or nothing to say. */
export function chapterStatus(chapter, readIds, list = availableChapters) {
  if (chapter.status !== "available") return "Segera";
  if (readIds.includes(chapter.id)) return "Selesai";
  return chapter.id === list.at(-1)?.id ? "Baru" : "";
}

/** Whole minutes still to read at a scroll ratio; zero once the ending is in view. */
export function remainingMinutes(chapter, ratio) {
  const position = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
  if (position >= 0.92) return 0;
  return Math.max(1, Math.ceil(readingMinutes(chapter) * (1 - position)));
}
