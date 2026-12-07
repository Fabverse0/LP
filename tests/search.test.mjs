import assert from "node:assert/strict";
import { test } from "node:test";
import { searchGlossary } from "../src/content/search.js";
import { glossary } from "../src/content/world.js";

const ids = (query) => searchGlossary(glossary, query).map((entry) => entry.id);

test("a blank query keeps every word", () => {
  assert.equal(searchGlossary(glossary, "   ").length, glossary.length);
});

test("romaji matches without its macron, in any case", () => {
  assert.ok(ids("RONIN").includes("ronin"));
  assert.ok(ids("chochin").includes("lentera"));
});

test("kanji and meaning text are searched too", () => {
  assert.ok(ids("蜜柑").includes("jeruk"));
  assert.ok(ids("lambang keluarga").includes("kamon"));
});

test("nonsense finds nothing", () => {
  assert.deepEqual(ids("zzzz"), []);
});
