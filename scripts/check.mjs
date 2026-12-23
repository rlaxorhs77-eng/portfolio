import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";

const file = (path) => new URL("../" + path, import.meta.url);
const content = (path) => readFile(file(path), "utf8");
const input = await Promise.all(
  [
    "components/work-landing.tsx",
    "components/closing.tsx",
    "components/work-showcase.tsx",
    "components/work-shelf.tsx",
    "content/project.ts",
    "content/cutaways.ts",
    "components/mascot.tsx",
    "components/portfolio-guide.tsx",
    "components/cutaway.tsx",
    "components/cover.tsx",
    "app/page.tsx",
    "components/gallery.tsx",
    "components/header.tsx",
  ].map(content),
);
const site = input.join("\n");
const guide = (await content("content/guide.ts")) + (await content("components/portfolio-guide.tsx"));
assert.deepEqual(
  [...site.matchAll(/<section id="(\w+)"/g)].map((m) => m[1]).filter((id) => id !== "cases"),
  ["intro", "project", "work", "engineering", "about"],
);
for (const route of ["gas-cutaway", "aed-cutaway"]) {
  assert(site.includes('"' + route + '"'), "Missing device route: " + route);
}
assert(!/\b(?:fetch|localStorage|sessionStorage|XMLHttpRequest|sendBeacon)\b/.test(guide),
  "The portfolio guide should keep questions in memory and answer locally");
const roles = [...site.matchAll(/\bid: "(\w+)"/g)].map((m) => m[1]);
assert.deepEqual(roles, ["db", "hardware", "tablet", "watch", "chatbot"]);
const articles = [...site.matchAll(/<article id="(\w+)"/g)].map((m) => m[1]);
assert.deepEqual(articles, roles, "Landing, shelf and case order must match");
const images = [...site.matchAll(/"\/(img\/[^"]+\.(?:svg|webp))"/g)].map((m) => m[1]);
for (const icon of site.matchAll(/<Icon name="([^"]+)"/g)) images.push("icons/" + icon[1] + ".svg");
for (const role of site.matchAll(/art: "(\w+)"/g))
  if (role[1] !== "mascot") images.push("img/roles/" + role[1] + ".webp");
const files = new Set([
  ...images,
  "demo.mp4",
  "og.jpg",
  "paper.svg",
  "field-sans.woff2",
  "examples/erd.mmd.txt",
  "examples/field-access.sql.txt",
]);
for (const path of files) assert((await stat(file("public/" + path))).size > 0, path);
for (const group of ["hardware/AEDalert", "hardware/GasPod", "tablet/", "watch/"]) {
  assert.equal([...files].filter((f) => f.startsWith("img/" + group)).length, 3, group);
}
assert.deepEqual([...files].filter((f) => f.startsWith("img/chatbot/")), [
  "img/chatbot/weather.webp",
  "img/chatbot/harness.svg",
]);
assert.deepEqual([...files].filter((f) => f.startsWith("img/watch-mini/")), [
  "img/watch-mini/motion.webp",
  "img/watch-mini/recovery.webp",
]);
for (const img of await readdir(file("public/img"), { recursive: true })) {
  if (/\.(?:svg|webp|jpg|png)$/.test(img)) assert(files.has("img/" + img), "Unlisted image: " + img);
}
const diagrams = ["public/img/erd.svg", "public/img/erd-officer.svg"];
const rendered = await Promise.all(diagrams.map(content));
await import("./render-erd.mjs");
assert.deepEqual(rendered, await Promise.all(diagrams.map(content)), "Regenerate the ERD with pnpm diagram");
console.log("Verified sections, five roles, device routes, photos, service screens, ERD and linked files.");
