import test from "node:test";
import assert from "node:assert/strict";
import { availableChapters, readingMinutes } from "../src/content/chapters.js";
import { readingSummary } from "../src/content/progress.js";

test("summarizes available chapter progress", () => {
  const summary = readingSummary([]);

  assert.equal(summary.done, 0);
  assert.equal(summary.total, availableChapters.length);
  assert.equal(
    summary.minutesLeft,
    availableChapters.reduce((total, chapter) => total + readingMinutes(chapter), 0),
  );
});

test("counts read chapters once and ignores unknown IDs", () => {
  const list = availableChapters.slice(0, 2);
  const summary = readingSummary([list[0].id, list[0].id, "unknown"], list);

  assert.deepEqual(summary, {
    done: 1,
    total: 2,
    minutesLeft: readingMinutes(list[1]),
  });
});

test("returns zero remaining minutes when every listed chapter is read", () => {
  const list = availableChapters.slice(0, 2);

  assert.deepEqual(
    readingSummary(list.map((chapter) => chapter.id), list),
    { done: 2, total: 2, minutesLeft: 0 },
  );
});

test("supports an empty chapter list", () => {
  assert.deepEqual(readingSummary(["unknown"], []), {
    done: 0,
    total: 0,
    minutesLeft: 0,
  });
});
