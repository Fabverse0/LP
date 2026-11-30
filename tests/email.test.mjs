import assert from "node:assert/strict";
import { test } from "node:test";
import { validateEmail } from "../src/content/email.js";

test("complete addresses pass, with surrounding spaces ignored", () => {
  for (const value of ["nama@domain.com", "  a.b+c@sub.contoh.co.id  "]) {
    assert.equal(validateEmail(value), "", value);
  }
});

test("an empty field asks for an address", () => {
  assert.equal(validateEmail("   "), "Tulis alamat surelmu dulu.");
});

test("incomplete addresses are rejected", () => {
  for (const value of ["nama", "nama@", "@domain.com", "nama@domain", "na ma@domain.com", "a@b..com", "a@domain.c"]) {
    assert.notEqual(validateEmail(value), "", value);
  }
});
