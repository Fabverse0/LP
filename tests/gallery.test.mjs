import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { frameForKey, frameNumber, frames } from "../src/content/gallery.js";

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

test("arrows wrap around and Home and End jump to the edges", () => {
  assert.equal(frameForKey("ArrowLeft", 0, 7), 6);
  assert.equal(frameForKey("ArrowRight", 6, 7), 0);
  assert.equal(frameForKey("Home", 4, 7), 0);
  assert.equal(frameForKey("End", 1, 7), 6);
});

test("other keys are left alone", () => {
  assert.equal(frameForKey("Enter", 2, 7), null);
  assert.equal(frameForKey("ArrowDown", 2, 7), null);
});
