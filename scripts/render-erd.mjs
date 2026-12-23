import { readFile, writeFile } from "node:fs/promises";

// Only the overview block is public. Coordinates keep the original connections
// legible at tablet width, with Korean names in front of the schema identifiers.
const original = await readFile(new URL("../public/examples/erd.mmd.txt", import.meta.url), "utf8");
const nodes = {
  company: ["조직", 146, 90],
  department: ["부서", 500, 90],
  app_user: ["사용자", 146, 293],
  site: ["현장", 500, 293],
  site_member: ["현장 배정", 146, 496],
  device: ["장치", 890, 80],
  alert: ["경보", 890, 222],
  procurement_contract: ["조달 계약", 890, 364],
  media: ["증빙 자료", 890, 506],
};
const lines = {
  "company.department": ["M256 90 H390", 323, 74],
  "company.app_user": ["M146 138 V245", 178, 199],
  "company.site": ["M256 114 H324 V269 H390", 324, 202],
  "app_user.site_member": ["M146 341 V448", 179, 402],
  "site.site_member": ["M500 341 V496 H256", 372, 478],
  ...Object.fromEntries(
    ["device", "alert", "procurement_contract", "media"].map((id, i) => [
      "site." + id,
      [`M610 293 H664 V${80 + 142 * i} H752`, 705, 65 + 142 * i],
    ]),
  ),
};
const rels = original
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [, a, b, caption] = line.match(/^\s*(\w+) \|\|--o\{ (\w+) : "?([^"]+)"?$/);
    const [path, x, y] = lines[a + "." + b];
    return `<path d="${path}" marker-end="url(#arrow)"/><text x="${x}" y="${y}">${caption}</text>`;
  });
if (rels.length !== Object.keys(lines).length) throw Error("ERD relationship count changed");
const rects = Object.entries(nodes).map(([key, [title, x, y]]) => {
  const w = x === 890 ? 272 : 216;
  const main = key === "site";
  return `<g transform="translate(${x} ${y})">
    <rect x="${-w / 2}" y="-47" width="${w}" height="94" rx="13" fill="${main ? "#146650" : "white"}" stroke="${main ? "#146650" : "#c1d4cb"}" stroke-width="2"/>
    <text y="-3" font-size="29" font-weight="700" fill="${main ? "white" : "#133932"}">${title}</text>
    <text y="26" font-family="monospace" font-size="18" fill="${main ? "#d4eee6" : "#4e6a63"}">${key}</text>
  </g>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 586" width="1060" height="586" text-anchor="middle" font-family="system-ui,sans-serif">
  <title>VitAlGuard 신규 스키마 ERD · 전체 골격</title>
  <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L7 4 L0 8" fill="#629683" stroke="none"/></marker></defs>
  <rect width="1060" height="586" fill="#f0f6f3"/>
  <style>g.links path{fill:none;stroke:#629683;stroke-width:2.2}g.links text{stroke:#f0f6f3;stroke-width:10;paint-order:stroke;fill:#305b4d;font-size:21px;font-weight:600}</style>
  <g class="links">${rels.join("\n")}</g>
  ${rects.join("\n")}
</svg>`;
await writeFile(new URL("../public/img/erd.svg", import.meta.url), svg + "\n");
