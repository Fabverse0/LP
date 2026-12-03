import assert from "node:assert/strict";
import { test } from "node:test";
import { chapters } from "../src/content/chapters.js";
import { panels } from "../src/content/storyboard.js";

test("scenes have unique ids and run in chapter order", () => {
  assert.equal(new Set(panels.map((panel) => panel.id)).size, panels.length);
  const order = panels.map((panel) => panel.chapter);
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test("every chapter appears in the storyboard", () => {
  for (const chapter of chapters) {
    assert.ok(panels.some((panel) => panel.chapter === chapter.number), `chapter ${chapter.number}`);
  }
});

test("only unreleased chapters are labelled Segera", () => {
  for (const panel of panels) {
    const soon = chapters[panel.chapter - 1].status === "soon";
    assert.equal(panel.kicker.endsWith("Segera"), soon, panel.id);
  }
});
