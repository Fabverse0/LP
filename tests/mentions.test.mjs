import test from "node:test";
import assert from "node:assert/strict";
import { chaptersMentioning, mentionsAny, peopleIn, wordsIn } from "../src/content/mentions.js";
import { getChapter } from "../src/content/chapters.js";
import { characters, glossary } from "../src/content/world.js";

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

test("characters appear where the story names them", () => {
  const ids = (id) => peopleIn(getChapter(id)).map((person) => person.id);
  assert.ok(ids("kain-tanpa-lambang").includes("ishida"));
  assert.ok(!ids("sungai-yang-sama").includes("ishida"));
  assert.ok(ids("sungai-yang-sama").includes("perempuan"));
});

test("only the oath is never named in the story", () => {
  const silent = [...characters, ...glossary].filter((entry) => chaptersMentioning(entry).length === 0);
  assert.deepEqual(silent.map((entry) => entry.id), ["sumpah"]);
});
