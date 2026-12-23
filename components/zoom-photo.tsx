"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import type { Photo } from "@/content/project";

const initial = { scale: 1, x: 0, y: 0 };
const maxZoom = 6;
type Point = { x: number; y: number };

function gesture(points: Map<number, Point>) {
  const [a, b = a] = points.values();
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    distance: Math.hypot(b.x - a.x, b.y - a.y),
  };
}

export function ZoomPhoto({ photo, children }: { photo: Photo; children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const [view, setView] = useState(initial);

  // Anchor the same point in the photo under the wheel cursor or pinch midpoint.
  const adjust = useCallback((factor: number, from?: Point, to = from) => {
    const area = viewport.current;
    const img = image.current;
    if (!area || !img) return;
    const box = area.getBoundingClientRect();
    const width = img.offsetWidth;
    const height = img.offsetHeight;
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    setView((previous) => {
      const scale = Math.max(1, Math.min(maxZoom, previous.scale * factor));
      if (scale <= 1.00001) return initial;
      const ratio = scale / previous.scale;
      const limit = (offset: number, size: number) => {
        const range = (size * (scale - 1)) / 2;
        return Math.max(-range, Math.min(range, offset));
      };
      return {
        scale,
        x: limit((to?.x ?? cx) - cx - ((from?.x ?? cx) - cx - previous.x) * ratio, width),
        y: limit((to?.y ?? cy) - cy - ((from?.y ?? cy) - cy - previous.y) * ratio, height),
      };
    });
  }, []);

  useEffect(() => {
    const area = viewport.current!;
    function wheel(event: WheelEvent) {
      event.preventDefault();
      if (!event.deltaY) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? area.clientHeight : 1;
      const pixels = Math.max(-240, Math.min(240, event.deltaY * unit));
      adjust(Math.exp(-pixels * (event.ctrlKey ? 0.01 : 0.002)), { x: event.clientX, y: event.clientY });
    }
    // React delegates wheel events passively. Cancel scrolling only on the open photo.
    area.addEventListener("wheel", wheel, { passive: false });
    const resize = new ResizeObserver(() => setView(initial));
    resize.observe(area);
    return () => {
      area.removeEventListener("wheel", wheel);
      resize.disconnect();
    };
  }, [adjust]);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    const before = gesture(pointers.current);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = gesture(pointers.current);
    adjust(before.distance ? after.distance / before.distance : 1, before, after);
  }

  const percent = Math.round(view.scale * 100);
  return (
    <>
      <div
        ref={viewport}
        className={view.scale > 1 ? "enlarged zoom" : "enlarged"}
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          ref={image}
          draggable={false}
          style={{ transform: `translate3d(${view.x}px,${view.y}px,0) scale(${view.scale})` }}
        />
      </div>
      <div className="photo-actions">
        {children}
        <div className="zoom-tools" role="group" aria-label="사진 배율">
          <span className="zoom-hint">{view.scale > 1 ? "드래그로 이동" : "스크롤로 확대·축소"}</span>
          <button
            type="button"
            aria-label="사진 축소"
            disabled={view.scale === 1}
            onClick={() => adjust(1 / 1.25)}
          >
            −
          </button>
          <button
            type="button"
            className="zoom-reset"
            title="원래 크기로"
            aria-label={`현재 ${percent}%, 원래 크기로`}
            onClick={() => setView(initial)}
          >
            {percent}%
          </button>
          <button
            type="button"
            aria-label="사진 확대"
            disabled={view.scale === maxZoom}
            onClick={() => adjust(1.25)}
          >
            +
          </button>
        </div>
      </div>
    </>
  );
}
