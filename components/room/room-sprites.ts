import { createWindowFilm } from "./window-film";
import { personas, seasons, type Season } from "./room-content";
import type { Display } from "./room-game";

async function loadImage(name: string) {
  const im = new Image();
  im.src = "/room/walk/" + name;
  await im.decode();
  return im;
}
type Point = [number, number];
type Calibration = { basis: Point[]; windowBasis: Point[]; anchor: Point; spriteScale: number };
export async function createSpriteDisplay(
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  signal: AbortSignal,
): Promise<Display> {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("그리기 화면을 열 수 없습니다.");
  const [cal, rooms, rigs, depth, film, pane, front, fronts] = await Promise.all([
    fetch("/room/walk/camera.json", { signal }).then((r) => r.json() as Promise<Calibration>),
    Promise.all(seasons.map(async (s) => [s.id, await loadImage(s.id.toLowerCase() + ".webp")] as const)),
    Promise.all(personas.map(async (p) => [p.id, await loadImage(p.id.toLowerCase() + ".webp")] as const)),
    loadImage("depth.png"),
    createWindowFilm(),
    loadImage("pane.png"),
    loadImage("front.png"),
    Promise.all(
      seasons.map(async (s) => [s.id, await loadImage("../window-" + s.id.toLowerCase() + ".webp")] as const),
    ),
  ]);
  const plates = new Map(rooms),
    sheets = new Map(rigs);
  const tmp = document.createElement("canvas");
  tmp.width = depth.width;
  tmp.height = depth.height;
  const reader = tmp.getContext("2d")!;
  reader.drawImage(depth, 0, 0);
  const depths = reader.getImageData(0, 0, depth.width, depth.height).data;
  function maskPath(bitmap: HTMLImageElement) {
    tmp.width = bitmap.width;
    tmp.height = bitmap.height;
    reader.drawImage(bitmap, 0, 0);
    const bytes = reader.getImageData(0, 0, tmp.width, tmp.height).data;
    const path = new Path2D();
    for (let y = 0; y < tmp.height; y++) {
      let first = -1;
      for (let x = 0; x <= tmp.width; x++) {
        const white = x < tmp.width && bytes[(y * tmp.width + x) * 4] > 127;
        if (white && first < 0) first = x;
        if (!white && first >= 0) {
          path.rect(first / tmp.width, y / tmp.height, (x - first) / tmp.width, 1.02 / tmp.height);
          first = -1;
        }
      }
    }
    return path;
  }
  const overviewMask = maskPath(pane),
    frontMask = maskPath(front),
    frontPlates = new Map(fronts);
  let active: Season = "Spring",
    w = 1,
    h = 1;
  function project(x: number, z: number, y: number, basis = cal.basis): Point {
    const [origin, bx, bz, by] = basis;
    return [0, 1].map(
      (i) => origin[i] + (bx[i] - origin[i]) * x + (bz[i] - origin[i]) * z + (by[i] - origin[i]) * y,
    ) as Point;
  }
  return {
    setSeason(value) {
      active = value;
    },
    resize(width, height) {
      w = width;
      h = height;
      const pixelRatio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * pixelRatio);
      canvas.height = Math.round(h * pixelRatio);
    },
    draw(p, view, dt, reduced, zoom) {
      const looking = view === "window";
      const plate = (looking ? frontPlates : plates).get(active)!,
        sheet = sheets.get(p.persona)!;
      const factor = (looking ? Math.max : Math.min)(w / plate.width, h / plate.height),
        dw = plate.width * factor,
        dh = plate.height * factor;
      ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
      ctx.fillStyle = "#beb9b0";
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      if (view === "room") {
        ctx.translate(w / 2, h / 2);
        ctx.scale(zoom.scale, zoom.scale);
        ctx.translate(-zoom.centerX * w, -zoom.centerY * h);
      }
      ctx.translate((w - dw) / 2, (h - dh) / 2);
      ctx.scale(dw, dh);
      ctx.drawImage(plate, 0, 0, 1, 1);
      film.tick(active, dt, reduced);
      const basis = looking ? cal.windowBasis : cal.basis;
      const [x0, y0] = project(-3.162, 1.09, 2.411, basis),
        [x1, y1] = project(-3.162, -1.65, 2.411, basis),
        [x2, y2] = project(-3.162, 1.09, 0.947, basis);
      ctx.save();
      ctx.clip(looking ? frontMask : overviewMask);
      ctx.transform(x1 - x0, y1 - y0, x2 - x0, y2 - y0, x0, y0);
      ctx.drawImage(film.canvas, 0, 0, 1, 1);
      ctx.restore();
      if (!looking && video.readyState >= 2) {
        const [ax, ay] = project(0.005, -1.836, 1.9665),
          [bx, by] = project(1.895, -1.836, 1.9665),
          [cx, cy] = project(0.005, -1.836, 0.9035);
        ctx.save();
        ctx.transform(bx - ax, by - ay, cx - ax, cy - ay, ax, ay);
        ctx.drawImage(video, 0, 0, 1, 1);
        ctx.restore();
      }
      if (view === "room") {
        const [px, py] = project(p.x, p.z, p.seated ? 0.38 : 0.065);
        const spriteH = (cal.spriteScale * plate.width) / (11.1 * plate.height),
          spriteW = (spriteH * (120 / 144) * plate.height) / plate.width;
        const stride = p.moving && !reduced ? Math.sin(p.gait) : 0;
        const left = px - spriteW * cal.anchor[0],
          top = py - spriteH * cal.anchor[1] - 0.002 * Math.abs(stride);
        const direction = ((Math.round((p.heading * 4) / Math.PI) % 8) + 8) % 8;
        const pose = p.seated ? 3 : stride > 0.3 ? 1 : stride < -0.3 ? 2 : 0;
        // Use the original camera depth pass to hide the parts of the rig behind furniture.
        const front = 128 + 20 * (0.507 * p.x + 0.702 * p.z + 0.5 * 0.5);
        const x0 = Math.max(0, Math.floor(left * depth.width)),
          x1 = Math.min(depth.width, Math.ceil((left + spriteW) * depth.width));
        const y0 = Math.max(0, Math.floor(top * depth.height)),
          y1 = Math.min(depth.height, Math.ceil((top + spriteH) * depth.height));
        ctx.save();
        ctx.beginPath();
        for (let y = y0; y < y1; y++) {
          let first = -1;
          for (let x = x0; x <= x1; x++) {
            const visible = x < x1 && depths[4 * (y * depth.width + x)] <= front;
            if (visible && first < 0) first = x;
            if (!visible && first >= 0) {
              ctx.rect(first / depth.width, y / depth.height, (x - first) / depth.width, 1.05 / depth.height);
              first = -1;
            }
          }
        }
        ctx.clip();
        ctx.drawImage(sheet, direction * 120, pose * 144, 120, 144, left, top, spriteW, spriteH);
        ctx.restore();
      }
      ctx.restore();
    },
    dispose() {
      canvas.width = canvas.height = 1;
    },
  };
}
