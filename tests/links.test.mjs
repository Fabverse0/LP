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
