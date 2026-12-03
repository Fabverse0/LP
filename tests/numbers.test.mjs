import assert from "node:assert/strict";
import { test } from "node:test";
import { spelledCount } from "../src/content/numbers.js";

test("small counts are spelled and capitalised", () => {
  assert.equal(spelledCount(4), "Empat");
  assert.equal(spelledCount(9), "Sembilan");
});

test("counts past the word list stay as digits", () => {
  assert.equal(spelledCount(24), "24");
});
