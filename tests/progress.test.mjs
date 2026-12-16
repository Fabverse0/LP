import test from "node:test";
import assert from "node:assert/strict";
import { availableChapters, readingMinutes } from "../src/content/chapters.js";
import { readingSummary, remainingMinutes, chapterStatus, progressLine } from "../src/content/progress.js";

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

test("minutes left shrink with the position and end at zero", () => {
  const chapter = availableChapters[0];
  assert.equal(remainingMinutes(chapter, 0), readingMinutes(chapter));
  assert.ok(remainingMinutes(chapter, 0.6) <= remainingMinutes(chapter, 0));
  assert.equal(remainingMinutes(chapter, 0.95), 0);
});

test("an odd position counts as the start", () => {
  const chapter = availableChapters[0];
  assert.equal(remainingMinutes(chapter, Number.NaN), readingMinutes(chapter));
  assert.equal(remainingMinutes(chapter, -3), readingMinutes(chapter));
});

test("chapter status names soon, finished and newest chapters", () => {
  const list = [
    { id: "a", status: "available" },
    { id: "b", status: "available" },
  ];
  assert.equal(chapterStatus({ id: "c", status: "soon" }, [], list), "Segera");
  assert.equal(chapterStatus(list[0], ["a"], list), "Selesai");
  assert.equal(chapterStatus(list[0], [], list), "");
  assert.equal(chapterStatus(list[1], [], list), "Baru");
  assert.equal(chapterStatus(list[1], ["b"], list), "Selesai");
});

test("progress line changes once everything is read", () => {
  assert.equal(progressLine({ done: 1, total: 5, minutesLeft: 9 }), "1 dari 5 bab selesai · sekitar 9 menit lagi");
  assert.equal(progressLine({ done: 5, total: 5, minutesLeft: 0 }), "Semua 5 bab selesai dibaca");
});
