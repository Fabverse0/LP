import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { artworkByPath, artworkImage } from "../src/content/artwork.js";

const root = new URL("../", import.meta.url);
const inPublic = (path) => existsSync(new URL(`public${path}`, root));

test("every size an artwork offers exists on disk", () => {
  for (const name of ["ronin", "landscape", "roninLayer", "grassLayer"]) {
    const { src, srcSet } = artworkImage(name, "100vw");
    for (const path of [src, ...srcSet.split(", ").map((entry) => entry.split(" ")[0])]) {
      assert.ok(inPublic(path), `missing ${path}`);
    }
  }
});

test("an unknown path is passed through unchanged", () => {
  assert.deepEqual(artworkByPath("/images/lain.webp", "100vw"), { src: "/images/lain.webp" });
});

test("known full-size paths retain responsive sources and sizes", () => {
  for (const name of ["ronin", "landscape", "roninLayer", "grassLayer"]) {
    const image = artworkImage(name, "50vw");
    assert.deepEqual(artworkByPath(image.src, "50vw"), image);
  }
});

test("every image path written in the source points at a real file", () => {
  const files = ["index.html", "public/site.webmanifest"];
  for (const folder of ["src", "src/components", "src/content"]) {
    for (const name of readdirSync(new URL(folder, root))) {
      if (/\.(jsx?|css)$/.test(name)) files.push(`${folder}/${name}`);
    }
  }
  for (const file of files) {
    const text = readFileSync(new URL(file, root), "utf8");
    for (const [path] of text.matchAll(/\/images\/[\w-]+\.webp/g)) {
      if (path === "/images/lain.webp") continue;
      assert.ok(inPublic(path), `${file} refers to missing ${path}`);
    }
  }
});
