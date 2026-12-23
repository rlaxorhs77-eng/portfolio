import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const load = (path) => readFile(new URL(path, import.meta.url), "utf8");
const spec = JSON.parse(await load("./field-access.architecture.json"));
const source = await load("../public/examples/erd.mmd.txt");
const nodes = Object.fromEntries(spec.components.map((n) => [n.id, n]));
const refs = [...source.matchAll(/^    (\w+) \|\|--o\{ (\w+) : /gm)].map(([, a, b]) => [a, b]);
const columns = Object.fromEntries(
  [...source.matchAll(/^    (\w+) \{\n([^{}]+?)^    \}/gm)].map(([, table, body]) => [
    table,
    body
      .trim()
      .split("\n")
      .map((line) => line.trim().split(/\s+/)[1]),
  ]),
);
// Archify follows a lookup. The ERD instead points from each parent to its children.
const route = spec.connections.map(({ from, to }) => [from, to]);
assert.deepEqual(route, [
  ["app_user", "site_member"],
  ["site_member", "site"],
  ["site", "alert"],
]);
assert.deepEqual(refs, [route[0], route[1].toReversed(), route[2]]);
assert.deepEqual(columns, {
  app_user: ["id", "role"],
  site_member: ["user_id", "site_id"],
  site: ["id", "name"],
  alert: ["id", "site_id"],
});

const palettes = {
  account: ["#bbebff", "#548cf0", "#235ac1", "#113985"],
  access: ["#acffe4", "#27bc96", "#058166", "#075445"],
  active: ["#c6f8ef", "#5bc6b0", "#218575", "#135c55"],
  alert: ["#fff4af", "#ffbf40", "#e58110", "#ac4f04"],
  off: ["#f8fafc", "#cfd9de", "#9cabb6", "#768994"],
};
const linear = (id, a, b, diag = true) =>
  `<linearGradient id="${id}" x2="${diag ? 1 : 0}" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const colors = Object.entries(palettes)
  .map(
    ([id, [light, mid, shade, deep]]) =>
      linear(id + "T", light, mid) + linear(id + "L", mid, shade, false) + linear(id + "R", shade, deep, false),
  )
  .join("");
const icons = {
  account:
    '<circle cy="-15" r="14" fill="currentColor"/><path d="M-26 22V17C-26-5 26-5 26 17V22Q26 26 21 26H-21Q-26 26-26 22" fill="currentColor"/>',
  access:
    '<path d="M0-31Q14-22 26-22V-4Q26 19 0 31Q-26 19-26-4V-22Q-14-22 0-31" fill="currentColor"/><path d="M-12-1L-3 9L13-9" stroke="#00634d" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  alert:
    '<path d="M-24 14Q-16 5-16-7Q-16-21-5-23Q-4-33 4-27L6-23Q17-20 17-6Q17 6 25 14L25 18H-24ZM-8 21H8Q0 36-8 21" fill="currentColor"/><path d="M-22-23Q-30-16-30-5M22-23Q30-16 30-5" stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round"/>',
  lock: '<path d="M-14 1V-12A14 14 0 0 1 14-12V1" fill="none" stroke="currentColor" stroke-width="7"/><rect x="-22" y="-5" width="44" height="32" rx="7" fill="currentColor"/><path d="M0 7V15" stroke="#637884" stroke-width="7" stroke-linecap="round"/>',
  A: '<path fill="currentColor" fill-rule="evenodd" d="M-26 25 -8 -25 8 -25 26 25 13 25 10 15 -10 15 -13 25ZM-7 5 7 5 0 -15Z"/>',
  B: '<path fill="currentColor" fill-rule="evenodd" d="M-20 -25H2Q30 -25 17 -4L13 -1C31 5 22 25 3 25H-20ZM-8 -15V-5H2Q15 -10 2 -15ZM-8 5V15H3Q18 10 3 5Z"/>',
};

// Orthographic projection. Visible cell faces, glass cap and inset plate all
// share the same basis, so the diagram stays sharp even when pinch-zoomed.
function block(x, y, tone, icon, rows = 3) {
  const pitch = 92 / 4,
    h = 18,
    height = rows * h,
    ink = palettes[tone][3];
  const face = (kind, transform, n) => {
    const v = kind === "T" ? pitch : h;
    return `<g transform="${transform}"><rect width="92" height="${n * v}" fill="${ink}" opacity=".11"/>${Array.from(
      { length: n * 4 },
      (_, i) =>
        `<rect x="${(i % 4) * pitch + 1}" y="${Math.floor(i / 4) * v + 1}" width="${pitch - 2}" height="${v - 2}" rx="2" fill="url(#${tone + kind})" stroke="#fff" stroke-opacity=".44" stroke-width="1"/>`,
    ).join("")}</g>`;
  };
  return `<g transform="translate(${x} ${y})">
    <use href="#shadow" y="${height + 18}"/><use href="#base" y="${height + 8}"/>
    ${face("L", "matrix(1 .48 0 1 -92 0)", rows)}
    ${face("R", "matrix(1 -.48 0 1 0 44.16)", rows)}
    ${face("T", "matrix(1 .48 -1 .48 0 -44.16)", 4)}
    <path d="M0 44v${height}" stroke="white" stroke-opacity=".82" stroke-width="2"/>
    <g transform="translate(0 -12)">
      <rect transform="matrix(1 .48 -1 .48 0 -40)" width="92" height="92" rx="9" fill="${ink}" opacity=".85"/>
      <rect transform="matrix(1 .48 -1 .48 0 -46)" width="92" height="92" rx="9" fill="url(#${tone}T)" stroke="white" stroke-width="2.5"/>
      <rect transform="matrix(1 .48 -1 .48 0 -39)" width="78" height="78" rx="6" fill="url(#${tone}L)" stroke="white" stroke-opacity=".6" stroke-width="1.5"/>
      <g transform="translate(0 -2) scale(1.09 .9)" color="${ink}">${icons[icon]}</g>
      <g transform="translate(0 -6) scale(1.09 .9)" color="white">${icons[icon]}</g>
    </g>
  </g>`;
}

function label(x, y, name, id, anchor = "middle", color = "#143e36") {
  return `<g transform="translate(${x} ${y})" text-anchor="${anchor}"><text font-size="${id === "alert" ? 32 : 36}" font-weight="750" fill="${color}">${name}</text>
    <text y="34" font-family="monospace" font-size="23" fill="#4b6661">${nodes[id].sublabel}</text></g>`;
}
const rail = (path, allowed = true) =>
  `<path d="${path}" fill="none" stroke="white" stroke-width="14"/><path d="${path}" stroke="${allowed ? "#148963" : "#96a8aa"}" stroke-width="6" fill="none" ${allowed ? "" : 'stroke-dasharray="9 9"'} marker-end="url(#${allowed ? "go" : "stop"})"/>`;
const arrow = (id, tint) =>
  `<marker id="${id}" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L13 7 0 14Z" fill="${tint}"/></marker>`;

function diagram(officer) {
  const account = officer ? "조달청 담당관" : "B현장 안전 담당관";
  const left = officer ? "#126348" : "#51626e";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 894" width="1024" height="894" font-family="system-ui,sans-serif" letter-spacing="-.7">
    <title>${spec.meta.title} · ${account}</title>
    <desc>${spec.cards[officer ? 0 : 1].items.join(". ")}</desc>
    <defs>
      ${colors}${arrow("go", "#148963")}${arrow("stop", "#96a8aa")}
      ${linear("ground", "#ffffff", "#dcebe5")}
      <pattern id="grid" width="104" height="50" patternUnits="userSpaceOnUse"><path d="M0 25L52 0 104 25 52 50Z" fill="none" stroke="#abc9c2" stroke-opacity=".27"/></pattern>
      <filter id="blur" x="-40%" y="-70%" width="180%" height="280%"><feGaussianBlur stdDeviation="13"/></filter>
      <g id="shadow"><path d="M-104 8L0-40 104 8 0 60Z" fill="#16553f" opacity=".22" filter="url(#blur)"/></g>
      <g id="base"><rect transform="matrix(1 .48 -1 .48 0 -40)" width="108" height="108" rx="10" fill="#a0bab7"/><rect transform="matrix(1 .48 -1 .48 0 -48)" width="108" height="108" rx="10" stroke="#fff" stroke-width="3" fill="url(#ground)"/></g>
    </defs>
    <rect width="1024" height="894" rx="22" fill="#f4f9f7"/><rect width="1024" height="894" fill="url(#grid)"/>
    ${rail("M512 172V248")}
    ${rail("M512 402V422L309 517", officer)}
    ${rail("M512 402V422L715 517")}
    <circle cx="512" cy="422" r="9" stroke="white" stroke-width="4" fill="#148963"/>
    ${rail("M248 639V712", officer)}${rail("M776 639V712")}
    ${block(512, 83, "account", "account", 2)}
    ${block(512, 314, "access", "access", 3)}
    ${block(248, 552, officer ? "active" : "off", "A", 2)}
    ${block(776, 552, "active", "B", 2)}
    ${block(248, 776, officer ? "alert" : "off", officer ? "alert" : "lock", 2)}
    ${block(776, 776, "alert", "alert", 2)}
    <g transform="translate(386 95)" text-anchor="end">
      <text font-size="32" font-weight="750" fill="#143e36">${nodes.app_user.label}<tspan font-size="27" font-weight="650" fill="#2359ae"> (${account})</tspan></text>
      <text y="34" font-family="monospace" font-size="23" fill="#4b6661">${nodes.app_user.sublabel}</text>
    </g>
    ${label(657, 328, nodes.site_member.label, "site_member", "start")}
    ${label(116, 558, "A 현장", "site", "end", left)}
    ${label(908, 558, "B 현장", "site", "start")}
    ${label(365, 781, officer ? "경보 1건" : "조회 차단", "alert", "start", left)}
    ${label(659, 781, "경보 1건", "alert", "end", "#126348")}
    <g font-family="monospace" font-size="23" fill="#516f69">
      <text x="544" y="223">user_id</text>
      <text x="512" y="490" text-anchor="middle">site_id</text>
    </g>
  </svg>\n`;
}

for (const [file, officer] of [
  ["erd.svg", false],
  ["erd-officer.svg", true],
]) {
  await writeFile(new URL("../public/img/" + file, import.meta.url), diagram(officer));
}
