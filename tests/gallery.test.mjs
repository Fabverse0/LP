import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { frameNumber, frames } from "../src/content/gallery.js";

test("frames have unique ids and complete text", () => {
  assert.equal(new Set(frames.map((frame) => frame.id)).size, frames.length);
  for (const frame of frames) {
    assert.ok(frame.label && frame.caption, frame.id);
    assert.match(frame.aspect, /^\d+ \/ \d+$/);
    assert.ok(frame.zoom >= 1, frame.id);
  }
});

test("every frame crops a plate that exists", () => {
  for (const frame of frames) {
    assert.ok(existsSync(new URL(`../public${frame.src}`, import.meta.url)), frame.src);
  }
});

test("frame numbers are two digits starting at one", () => {
  assert.equal(frameNumber(0), "01");
  assert.equal(frameNumber(11), "12");
});
