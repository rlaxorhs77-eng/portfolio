import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { readFile, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const exportDirectory = path.resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const port = Number(process.env.PORT ?? 3000);
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".gz": "application/gzip", ".mp4": "video/mp4", ".pdf": "application/pdf", ".woff2": "font/woff2" };

let root;
try { root = await realpath(exportDirectory); } catch {
  console.error("out/이 없습니다. pnpm build를 먼저 실행해 주세요.");
  process.exit(1);
}

createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    let target = path.resolve(root, `.${pathname}`);
    if (target !== root && !target.startsWith(`${root}${path.sep}`)) throw new Error("Invalid path");
    if ((await stat(target)).isDirectory()) target = path.join(target, "index.html");
    target = await realpath(target);
    if (!target.startsWith(`${root}${path.sep}`)) throw new Error("Invalid path");
    const { size } = await stat(target);
    const type = mime[path.extname(target)] ?? "application/octet-stream";
    const headers = { "Content-Type": type, "Content-Length": size, "X-Content-Type-Options": "nosniff" };
    let start = 0, end = size - 1;
    if (type === "video/mp4") headers["Accept-Ranges"] = "bytes";
    const range = type === "video/mp4" && req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match && match[1]) {
        start = Number(match[1]);
        if (match[2]) end = Math.min(end, Number(match[2]));
      } else if (match && match[2]) {
        start = Math.max(0, size - Number(match[2]));
      }
      if (!match || (!match[1] && !match[2]) || start > end || start >= size) {
        res.writeHead(416, { "Content-Range": `bytes */${size}` }); res.end(); return;
      }
      headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      headers["Content-Length"] = end - start + 1;
    }
    res.writeHead(range ? 206 : 200, headers);
    if (req.method === "HEAD" || !size) res.end();
    else await pipeline(createReadStream(target, { start, end }), res).catch(() => res.destroy());
  } catch {
    const body = await readFile(path.join(root, "404.html")).catch(() => Buffer.from("찾을 수 없는 페이지입니다."));
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Content-Length": body.length });
    res.end(req.method === "HEAD" ? undefined : body);
  }
}).listen(port, "localhost", () => console.log(`정적 사이트: http://localhost:${port}`));
