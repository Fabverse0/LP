import assert from "node:assert/strict";
import { test } from "node:test";
import { LINK_KINDS, linkHash, readHash } from "../src/content/links.js";

test("a link reads back to its id", () => {
  for (const kind of Object.values(LINK_KINDS)) {
    assert.equal(readHash(linkHash(kind, "jalan-01"), kind), "jalan-01");
  }
});

test("a link of another kind, or a broken one, gives null", () => {
  assert.equal(readHash("#bingkai/ronin", LINK_KINDS.character), null);
  assert.equal(readHash("#tokoh/", LINK_KINDS.character), null);
  assert.equal(readHash("#tokoh/Kage Besar", LINK_KINDS.character), null);
  assert.equal(readHash("", LINK_KINDS.read), null);
  assert.equal(readHash(undefined, LINK_KINDS.read), null);
});

test("every frame, person, chapter, and word id survives a round trip through a link", async () => {
  const { frames } = await import("../src/content/gallery.js");
  const { characters, glossary } = await import("../src/content/world.js");
  const { chapters } = await import("../src/content/chapters.js");
  const groups = [[LINK_KINDS.frame, frames], [LINK_KINDS.character, characters], [LINK_KINDS.read, chapters], [LINK_KINDS.word, glossary]];
  for (const [kind, items] of groups) {
    for (const item of items) assert.equal(readHash(linkHash(kind, item.id), kind), item.id);
  }
});

test("link kinds never shadow a section the jump keys point at", async () => {
  const { jumpTargets } = await import("../src/content/navigation.js");
  const sections = new Set(jumpTargets.map((target) => target.id));
  for (const kind of Object.values(LINK_KINDS)) assert.ok(!sections.has(kind), kind);
});
