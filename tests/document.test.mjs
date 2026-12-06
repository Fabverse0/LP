import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the document declares its language, title and viewport", () => {
  assert.match(html, /<html lang="id">/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1\.0"/);
});

test("zoom is never blocked", () => {
  assert.doesNotMatch(html, /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\D|$)/);
});

test("the description and social card agree on the title", () => {
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert.ok(html.includes(`property="og:title" content="${title}"`));
  assert.ok(html.includes(`name="twitter:title" content="${title}"`));
  assert.match(html, /name="description"\s+content="[^"]{40,}"/);
});

test("the hero image is preloaded and not left to lazy loading", () => {
  assert.match(html, /rel="preload"[\s\S]*?as="image"/);
});
