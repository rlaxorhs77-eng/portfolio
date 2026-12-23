"use client";

import { Mascot } from "./mascot";
import { useLayoutEffect, useRef } from "react";

// Sample the opaque pixels of the portfolio's own renders. The final frame
// is a regular high-resolution image, even when canvas isn't available.
function samples(sources: HTMLImageElement[]) {
  const sample = document.createElement("canvas");
  sample.width = 88;
  sample.height = sources.length > 1 ? 88 : 78;
  const ctx = sample.getContext("2d");
  if (!ctx) return [];
  for (const source of sources) ctx.drawImage(source, 0, 0, sample.width, sample.height);
  const { data } = ctx.getImageData(0, 0, sample.width, sample.height);
  const points = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 112) continue;
    const x = (((i / 4) % sample.width) + 0.5) / sample.width;
    const y = (Math.floor(i / 4 / sample.width) + 0.5) / sample.height;
    const angle = 6 * (x - y) + (i % 271) * 0.08;
    const radius = 0.065 + (i % 107) / 450;
    points.push({
      x,
      y,
      dx: Math.cos(angle) * radius,
      dy: Math.sin(angle) * radius,
      delay: (1 - y) * 0.29 + (i % 37) / 310,
      color: `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`,
    });
  }
  return points;
}

export function RoleObject({ art, animate }: { art: string; animate: boolean }) {
  const photo = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const image = photo.current!;
    const images = Array.from(image.querySelectorAll("img"));
    const canvas = layer.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!animate || reduced.matches) return;
    let cancelled = false,
      frame = 0;
    function stop() {
      cancelled = true;
      cancelAnimationFrame(frame);
      image.style.opacity = "";
      canvas.style.opacity = "0";
    }
    reduced.addEventListener("change", stop);
    function assemble() {
      if (cancelled) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const points = samples(images);
      if (!points.length) return;
      const ratio = Math.min(devicePixelRatio, 2);
      const w = (canvas.width = Math.round(canvas.clientWidth * ratio));
      const h = (canvas.height = Math.round(canvas.clientHeight * ratio));
      const start = performance.now();
      const clamp = (v: number) => Math.max(0, Math.min(1, v));
      const draw = (now: number) => {
        const t = clamp((now - start) / 1020);
        if (t >= 1 || cancelled) {
          stop();
          return;
        }
        const mix = clamp((t - 0.62) / 0.36);
        canvas.style.opacity = String((1 - mix) * clamp(t * 9));
        image.style.opacity = String(mix);
        ctx.clearRect(0, 0, w, h);
        for (const point of points) {
          const k = clamp((t - point.delay) / 0.51);
          const travel = (1 - k) ** 3;
          const x = w * (0.125 + 0.75 * (point.x + travel * point.dx));
          const y = h * (0.125 + 0.75 * (point.y + travel * point.dy));
          const r = w * (0.00125 + k * 0.0028);
          ctx.fillStyle = point.color;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        frame = requestAnimationFrame(draw);
      };
      draw(start);
    }
    if (images.every((img) => img.complete && img.naturalWidth)) assemble();
    else
      Promise.all(images.map((img) => img.decode()))
        .then(assemble)
        .catch(stop);
    return () => {
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, [animate]);

  return (
    <div className="object" aria-hidden="true">
      <div ref={photo}>
        {art === "mascot" ? (
          <Mascot />
        ) : (
          <img width="840" height="740" src={`/img/roles/${art}.webp`} alt="" draggable={false} />
        )}
      </div>
      <canvas ref={layer} />
    </div>
  );
}
