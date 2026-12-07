import { availableChapters, readingMinutes } from "./chapters.js";

export function readingSummary(readIds, list = availableChapters) {
  const readIdSet = new Set(readIds);
  const done = list.filter((chapter) => readIdSet.has(chapter.id)).length;
  const minutesLeft = list
    .filter((chapter) => !readIdSet.has(chapter.id))
    .reduce((total, chapter) => total + readingMinutes(chapter), 0);

  return { done, total: list.length, minutesLeft };
}

/** Whole minutes still to read at a scroll ratio; zero once the ending is in view. */
export function remainingMinutes(chapter, ratio) {
  const position = Number.isFinite(ratio) ? Math.min(1, Math.max(0, ratio)) : 0;
  if (position >= 0.92) return 0;
  return Math.max(1, Math.ceil(readingMinutes(chapter) * (1 - position)));
}
