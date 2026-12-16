import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import {
  chapters,
  markChapterRead,
  readChapterIds,
  readLastChapterId,
  readScroll,
  rememberLastChapter,
  resetReading,
  saveScroll,
} from "../src/content/chapters.js";

const FIRST = "jalan-tanpa-tuan";
const SECOND = "sungai-yang-sama";
// A draft of our own, so these tests do not need the story to be unfinished.
const UPCOMING = "draf";
chapters.push({ id: UPCOMING, status: "soon", paragraphs: [] });

function installBrowserStub() {
  const store = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => store.set(key, String(value)),
      removeItem: (key) => store.delete(key),
    },
    dispatchEvent: () => true,
  };
  globalThis.CustomEvent = class CustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }
  };
}

beforeEach(installBrowserStub);

test("the last chapter is remembered and only open chapters count", () => {
  assert.equal(readLastChapterId(), null);
  rememberLastChapter(SECOND);
  assert.equal(readLastChapterId(), SECOND);
  rememberLastChapter(UPCOMING);
  assert.equal(readLastChapterId(), SECOND);
  rememberLastChapter("missing");
  assert.equal(readLastChapterId(), SECOND);
});

test("finished chapters are listed once", () => {
  markChapterRead(FIRST);
  markChapterRead(FIRST);
  markChapterRead(SECOND);
  assert.deepEqual(readChapterIds(), [FIRST, SECOND]);
});

test("upcoming chapters and duplicate ids in stored progress are ignored", () => {
  window.localStorage.setItem("kage:read", JSON.stringify([FIRST, UPCOMING, FIRST, "tidak-ada"]));
  assert.deepEqual(readChapterIds(), [FIRST]);

  markChapterRead(UPCOMING);
  assert.deepEqual(readChapterIds(), [FIRST]);
});

test("scroll position is clamped between zero and one", () => {
  assert.equal(readScroll(FIRST), 0);
  saveScroll(FIRST, 0.4);
  assert.equal(readScroll(FIRST), 0.4);
  saveScroll(FIRST, 7);
  assert.equal(readScroll(FIRST), 1);
});

test("resetReading clears the trail, the finished list and the positions", () => {
  rememberLastChapter(FIRST);
  markChapterRead(FIRST);
  saveScroll(FIRST, 0.5);
  resetReading();
  assert.equal(readLastChapterId(), null);
  assert.deepEqual(readChapterIds(), []);
  assert.equal(readScroll(FIRST), 0);
});

test("broken stored data falls back to empty values", () => {
  window.localStorage.setItem("kage:read", "{not json");
  window.localStorage.setItem("kage:scroll", "{not json");
  assert.deepEqual(readChapterIds(), []);
  assert.equal(readScroll(FIRST), 0);
});

test("an array stored as scroll positions is discarded before saving", () => {
  window.localStorage.setItem("kage:scroll", JSON.stringify([0.7]));
  saveScroll(FIRST, 0.4);
  assert.deepEqual(JSON.parse(window.localStorage.getItem("kage:scroll")), { [FIRST]: 0.4 });
});

test("invalid stored scroll values do not masquerade as positions", () => {
  for (const value of [true, [0.7], "0.7", null, {}]) {
    window.localStorage.setItem("kage:scroll", JSON.stringify({ [FIRST]: value }));
    assert.equal(readScroll(FIRST), 0);
  }
});

test("invalid scroll updates do not overwrite a saved position", () => {
  saveScroll(FIRST, 0.4);
  for (const value of [NaN, Infinity, -Infinity, null, "0.8"]) {
    saveScroll(FIRST, value);
    assert.equal(readScroll(FIRST), 0.4);
  }
});

test("reading events are emitted only when progress changes", () => {
  const events = [];
  window.dispatchEvent = (event) => events.push([event.type, event.detail]);
  rememberLastChapter(FIRST);
  markChapterRead(FIRST);
  markChapterRead(FIRST);
  markChapterRead(UPCOMING);
  assert.deepEqual(events, [["kage:last-chapter", FIRST], ["kage:read", FIRST]]);
});

test("blocked storage does not throw or announce unsaved progress", () => {
  const events = [];
  window.dispatchEvent = (event) => events.push(event);
  window.localStorage = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
    removeItem() { throw new Error("blocked"); },
  };
  assert.equal(readLastChapterId(), null);
  assert.deepEqual(readChapterIds(), []);
  assert.equal(readScroll(FIRST), 0);
  assert.doesNotThrow(() => {
    rememberLastChapter(FIRST);
    markChapterRead(FIRST);
    saveScroll(FIRST, 0.5);
    resetReading();
  });
  assert.deepEqual(events, []);
});

test("reset announces cleared progress and preserves unrelated storage", () => {
  rememberLastChapter(FIRST);
  markChapterRead(FIRST);
  window.localStorage.setItem("unrelated", "keep");
  const events = [];
  window.dispatchEvent = (event) => events.push([event.type, event.detail]);
  resetReading();
  assert.deepEqual(events, [["kage:last-chapter", null], ["kage:read", null]]);
  assert.equal(window.localStorage.getItem("unrelated"), "keep");
});
