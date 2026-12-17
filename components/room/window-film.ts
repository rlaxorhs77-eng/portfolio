import { seasons, type Season } from "./room-content";

export const loopSeconds: Record<Season, number> = { Spring: 29, Summer: 37, Autumn: 31, Winter: 41 };
const tau = 2 * Math.PI;
export async function createWindowFilm() {
  async function image(name: string) {
    const im = new Image();
    im.src = "/room/window/" + name + ".webp";
    await im.decode();
    return im;
  }
  const [plates, birds] = await Promise.all([
    Promise.all(seasons.map((s) => image(s.id.toLowerCase()))),
    image("wildlife"),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 864;
  canvas.height = 486;
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const w = canvas.width,
    h = canvas.height;
  let lastSeason: Season | undefined,
    lastFrame = -1,
    clock = 0;
  function paint(season: Season, seconds: number) {
    const ix = seasons.findIndex((s) => s.id === season);
    const t =
        (((seconds % loopSeconds[season]) + loopSeconds[season]) % loopSeconds[season]) / loopSeconds[season],
      phase = t * tau;
    const im = plates[ix];
    ctx.save();
    ctx.scale(w / 864, h / 486);
    // Gently displace the nearby canopy in strips; motion fades to zero at the distant ridge.
    for (let y = 0; y < 486; y += 4) {
      const v = y / 486;
      const strength = season === "Winter" ? 0.55 : season === "Summer" ? 2.7 : 1.8;
      const foreground = Math.max(0, 0.44 - v) * 2.3 + Math.max(0, v - 0.7) * 2;
      const dx = strength * foreground * (Math.sin(phase * 3 + v * 5) + 0.43 * Math.sin(phase * 5 - v * 4));
      ctx.drawImage(
        im,
        3 + dx,
        (y / 486) * im.height,
        im.width - 7,
        (Math.min(4, 486 - y) / 486) * im.height,
        0,
        y,
        864,
        Math.min(4, 486 - y),
      );
    }
    function bird(row: number, pose: number, cx: number, feet: number, width: number, lift = 1) {
      ctx.save();
      ctx.translate(cx, feet);
      ctx.scale(1, lift);
      ctx.drawImage(
        birds,
        pose * 160,
        row * 120,
        160,
        120,
        -width / 2,
        (-width * 116) / 160,
        width,
        (width * 120) / 160,
      );
      ctx.restore();
    }
    if (season === "Spring") {
      const hop = Math.pow(Math.max(0, Math.sin(phase * 3)), 12);
      bird(0, hop > 0.72 ? 2 : Math.sin(phase * 2 - 0.5) > 0.35 ? 1 : 0, 457 + 2 * hop, 249 - 7 * hop, 138);
    } else if (season === "Winter") {
      let x = 421,
        y = 278,
        visible = true,
        flight = 0;
      if (t >= 0.47 && t < 0.61) {
        const k = (t - 0.47) / 0.14;
        x -= 560 * k * k;
        y -= 145 * k;
        flight = k;
      } else if (t >= 0.61 && t < 0.78) visible = false;
      else if (t >= 0.78 && t < 0.97) {
        const k = (t - 0.78) / 0.19;
        x += 555 * (1 - k);
        y -= 143 * (1 - k);
        flight = 1 - k;
      }
      if (visible)
        bird(
          1,
          flight > 0 ? 2 : Math.sin(phase * 4 + 0.2) > 0.35 ? 1 : 0,
          x,
          y,
          111,
          flight > 0 ? 0.82 + 0.18 * Math.cos(flight * tau * 7) : 1,
        );
    }
    const count = season === "Spring" ? 12 : season === "Autumn" ? 5 : season === "Summer" ? 50 : 14;
    for (let i = 0; i < count; i++) {
      const cycle = (t + i * (season === "Autumn" ? 0.191 : 0.137)) % 1;
      const span = season === "Autumn" ? 0.115 : season === "Spring" ? 0.57 : 0.32;
      if (cycle >= span) continue;
      const k = cycle / span;
      let x = 65 + ((i * 139 + 86) % 735),
        y = season === "Autumn" ? 35 + (i % 3) * 23 : -10;
      x += Math.sin(k * 7 + i) * 17 + k * (season === "Summer" ? -42 : 35);
      y += k * (season === "Summer" ? 530 : 385);
      const fade = Math.min(1, k * 12, (1 - k) * 10);
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = fade;
      if (season === "Summer") {
        ctx.globalAlpha = fade * Math.max(0, 1 - Math.abs(t - 0.57) / 0.18) * 0.33;
        ctx.strokeStyle = "#e2efee";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-2, 10);
        ctx.stroke();
      } else if (season === "Winter") {
        ctx.globalAlpha = fade * 0.5;
        ctx.fillStyle = "#f6fbff";
        ctx.beginPath();
        ctx.arc(0, 0, 0.8 + (i % 3) * 0.55, 0, tau);
        ctx.fill();
      } else if (season === "Spring") {
        ctx.rotate(k * 5 + i);
        ctx.scale(0.45 + 0.55 * Math.abs(Math.cos(k * 6 + i)), 1);
        const shade = ctx.createLinearGradient(-3, -2, 3, 3);
        shade.addColorStop(0, "#ffe8e8");
        shade.addColorStop(1, "#dc9ba5");
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.bezierCurveTo(-6, 0, -3, -5, 0, -2);
        ctx.bezierCurveTo(3, -6, 6, -1, 0, 3);
        ctx.fill();
      } else {
        ctx.rotate(k * 5 + i);
        ctx.scale(0.25 + 0.75 * Math.abs(Math.cos(k * 7)), 1);
        ctx.fillStyle = i % 2 ? "#b9521e" : "#a43416";
        ctx.beginPath();
        ctx.moveTo(0, 6);
        for (const [x, y] of [
          [-6, 0],
          [-3, 0],
          [-5, -5],
          [-1, -2],
          [0, -8],
          [2, -2],
          [6, -5],
          [4, 0],
          [7, 0],
        ])
          ctx.lineTo(x, y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#f4a357";
        ctx.lineWidth = 0.55;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(0, 8);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function tick(season: Season, dt: number, reduced: boolean) {
    if (lastSeason !== season) {
      clock = 0;
      lastFrame = -1;
      lastSeason = season;
    }
    clock = (clock + dt) % loopSeconds[season];
    const time = reduced ? 2 : clock,
      frame = Math.floor(time * 20);
    if (frame === lastFrame) return false;
    lastFrame = frame;
    paint(season, time);
    return true;
  }
  paint("Spring", 0);
  return { canvas, paint, tick };
}
