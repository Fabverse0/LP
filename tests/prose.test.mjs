import assert from "node:assert/strict";
import { test } from "node:test";
import { chapters } from "../src/content/chapters.js";

const open = chapters.filter((chapter) => chapter.status === "available");

test("paragraphs end like sentences", () => {
  for (const chapter of open) {
    chapter.paragraphs.forEach((paragraph, index) => {
      assert.match(paragraph, /[.!?”]$/, `${chapter.id} paragraph ${index + 1}`);
    });
  }
});

test("quotes are curly and spacing is clean", () => {
  for (const chapter of open) {
    for (const paragraph of chapter.paragraphs) {
      assert.ok(!paragraph.includes('"'), `${chapter.id} has a straight quote`);
      assert.ok(!/ {2,}/.test(paragraph), `${chapter.id} has a double space`);
      assert.ok(!/\s[,.;:!?]/.test(paragraph), `${chapter.id} has a space before punctuation`);
      assert.ok(!paragraph.includes("..."), `${chapter.id} uses three dots`);
    }
  }
});

test("curly quotes open and close in matching pairs", () => {
  for (const chapter of open) {
    for (const paragraph of chapter.paragraphs) {
      const opening = (paragraph.match(/“/g) ?? []).length;
      const closing = (paragraph.match(/”/g) ?? []).length;
      assert.equal(opening, closing, `${chapter.id}: ${paragraph.slice(0, 40)}`);
    }
  }
});
