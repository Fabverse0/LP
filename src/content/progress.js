import { availableChapters, readingMinutes } from "./chapters.js";

export function readingSummary(readIds, list = availableChapters) {
  const readIdSet = new Set(readIds);
  const done = list.filter((chapter) => readIdSet.has(chapter.id)).length;
  const minutesLeft = list
    .filter((chapter) => !readIdSet.has(chapter.id))
    .reduce((total, chapter) => total + readingMinutes(chapter), 0);

  return { done, total: list.length, minutesLeft };
}
