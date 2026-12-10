import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { READER_THEME_KEY, readReaderTheme, saveReaderTheme } from "../src/content/preferences.js";

let store;

beforeEach(() => {
  store = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
    },
  };
});

test("the reader starts dark and keeps a valid choice", () => {
  assert.equal(readReaderTheme(), "night");
  saveReaderTheme("paper");
  assert.equal(readReaderTheme(), "paper");
});

test("unknown themes are neither stored nor read back", () => {
  saveReaderTheme("neon");
  assert.equal(store.size, 0);
  store.set(READER_THEME_KEY, "neon");
  assert.equal(readReaderTheme(), "night");
});

test("blocked storage falls back to the dark theme", () => {
  globalThis.window = {
    get localStorage() {
      throw new Error("blocked");
    },
  };
  assert.equal(readReaderTheme(), "night");
  assert.doesNotThrow(() => saveReaderTheme("paper"));
});

test("text size steps stop at the smallest and largest size", async () => {
  const { stepTextSize, textSizes } = await import("../src/content/preferences.js");
  assert.equal(stepTextSize("medium", 1), "large");
  assert.equal(stepTextSize("large", 1), "large");
  assert.equal(stepTextSize("small", -1), "small");
  assert.equal(stepTextSize("unknown", -1), "small");
  assert.equal(new Set(textSizes.map((size) => size.id)).size, textSizes.length);
});
