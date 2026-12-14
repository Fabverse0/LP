import test from "node:test";
import assert from "node:assert/strict";
import { mentionsAny, wordsIn } from "../src/content/mentions.js";
import { getChapter } from "../src/content/chapters.js";

test("mentions match whole words, with or without -nya", () => {
  assert.equal(mentionsAny("Jeruknya sudah habis.", ["Jeruk"]), true);
  assert.equal(mentionsAny("Di bawah lentera.", ["Lentera"]), true);
  assert.equal(mentionsAny("Jerukan", ["Jeruk"]), false);
  assert.equal(mentionsAny("sejeruk", ["Jeruk"]), false);
});

test("a chapter lists only the words it uses", () => {
  const ids = wordsIn(getChapter("kain-tanpa-lambang")).map((entry) => entry.id);
  assert.ok(ids.includes("gulungan"));
  assert.ok(ids.includes("kamon"));
  assert.deepEqual(wordsIn({ title: "x", intro: "y", paragraphs: [] }), []);
});
