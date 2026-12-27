import { readFileSync as read, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const files = readdirSync("dist", { recursive: true }).filter((x) =>
  x.endsWith("index.html"),
);
const pages = new Map(
  files.map((f) => [
    "/" + f.replaceAll("\\", "/").slice(0, -10),
    read("dist/" + f, "utf8"),
  ]),
);
assert(pages.size >= 24);
let count = 0;
for (const [path, html] of pages) {
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  for (const [, url] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    if (!/^[#/]/.test(url)) continue;
    const { pathname, hash } = new URL(url, "https://basola.de" + path);
    const target = pages.get(pathname);
    assert(target, path + " -> " + url);
    if (hash)
      assert(
        target.includes('id="' + hash.slice(1) + '"'),
        path + " -> " + url,
      );
    count++;
  }
  for (const [, url] of html.matchAll(
    /<(?:img|script|source|video)\b[^>]*?src="(\/[^"]+)"/g,
  ))
    assert(existsSync("dist" + decodeURI(url)), url);
}
console.log(pages.size + " pages, " + count + " internal links OK");
const map = read("dist/sitemap.xml", "utf8");
for (const path of pages.keys())
  assert(map.includes("https://basola.de" + path + "</loc>"), path);
