"use client";

import { useEffect, useRef } from "react";
import { roles } from "@/content/project";
import { Icon } from "./icon";
import { Mascot } from "./mascot";

type ShelfProps = { onOpen: (index: number, trigger: HTMLElement) => void };
const total = roles.length;
const wrap = (position: number) => ((((position + total / 2) % total) + total) % total) - total / 2;
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function WorkShelf({ onOpen }: ShelfProps) {
  const rack = useRef<HTMLDivElement>(null);
  const turn = useRef<(step: number) => void>(() => {});
  const dragged = useRef(false);

  useEffect(() => {
    const stage = rack.current!;
    const books = Array.from(stage.querySelectorAll<HTMLElement>(".book-slot"));
    const compact = matchMedia("(max-width: 1000px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let position = 0,
      destination = 0,
      raf = 0,
      last = 0,
      pitch = 1;
    let wheelEnd: ReturnType<typeof setTimeout> | undefined;
    let drag: {
      id: number;
      x: number;
      y: number;
      start: number;
      time: number;
      velocity: number;
      lastX: number;
    } | null = null;

    function render() {
      // Place the covers on the inside of a cylinder. A wrapping book turns
      // edge-on before changing sides, without duplicating the case content.
      const center = compact.matches ? 0 : (total - 1) / 2;
      books.forEach((book, index) => {
        const slot = wrap(index - position - center);
        const edge = Math.max(0, (Math.abs(slot) - (total - 1) / 2) * 2);
        const fold = edge * edge * (3 - 2 * edge);
        book.style.setProperty("--slot", String(slot));
        const flip = Math.sin(Math.PI * slot) ** 2;
        const yaw = (compact.matches ? 9 : 6) * slot + Math.sign(slot) * flip * 29;
        book.style.setProperty("--turn", -(yaw * (1 - fold) + Math.sign(slot) * fold * 90) + "deg");
        book.style.visibility =
          fold > 0.995 || (compact.matches && Math.abs(slot) > 1.77) ? "hidden" : "visible";
        book.style.zIndex = String(Math.round((total - Math.abs(slot)) * 100));
      });
    }

    function update(time: number) {
      const elapsed = last ? Math.min(50, time - last) : 16;
      last = time;
      position += (destination - position) * (1 - Math.exp(-elapsed / 106));
      if (Math.abs(destination - position) < 0.001 || reduced.matches) {
        position = destination = wrap(destination);
        raf = last = 0;
      } else raf = requestAnimationFrame(update);
      render();
    }
    function settle(target: number) {
      clearTimeout(wheelEnd);
      destination = Math.round(target);
      if (!raf) raf = requestAnimationFrame(update);
    }
    turn.current = (step) => settle(destination + step);
    // Keep the books in the opening pose until the covers are in view.
    // Short landscape screens may not be tall enough to fit the whole rack.
    let reveal: IntersectionObserver | undefined;
    let threshold = 0;
    function showBooks() {
      stage.dataset.ready = "true";
      reveal?.disconnect();
    }
    function measure() {
      pitch = books[0].offsetWidth * 1.08;
      render();
      if (stage.dataset.ready === "true") return;
      const next = Math.min(0.85, (innerHeight * 0.75) / stage.offsetHeight);
      if (threshold === next) return;
      threshold = next;
      reveal?.disconnect();
      reveal = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.intersectionRatio >= threshold)) showBooks();
        },
        { threshold },
      );
      reveal.observe(stage);
    }
    stage.dataset.ready = reduced.matches ? "true" : "false";
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    compact.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    stage.addEventListener("focusin", showBooks, { once: true });
    measure();

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      dragged.current = false;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        start: position,
        time: event.timeStamp,
        velocity: 0,
        lastX: event.clientX,
      };
    }
    function move(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      if (!event.buttons && event.pointerType === "mouse") {
        release(event);
        return;
      }
      const dx = event.clientX - drag.x,
        dy = event.clientY - drag.y;
      if (!dragged.current) {
        if (Math.abs(dx) < 7) return;
        if (Math.abs(dx) < Math.abs(dy)) {
          drag = null;
          return;
        }
        stage.setPointerCapture(event.pointerId);
        dragged.current = true;
        stage.dataset.dragging = "true";
        drag.start = position;
        cancelAnimationFrame(raf);
        clearTimeout(wheelEnd);
        raf = last = 0;
      }
      const speed = (drag.lastX - event.clientX) / Math.max(8, event.timeStamp - drag.time);
      drag.velocity = 0.6 * drag.velocity + 0.4 * speed;
      drag.time = event.timeStamp;
      drag.lastX = event.clientX;
      position = destination = drag.start - dx / pitch;
      render();
    }
    function release(event: PointerEvent) {
      // Touch capture first moves from the cover to the rack. That transfer
      // fires a bubbling lostpointercapture before the swipe has finished.
      if (event.type === "lostpointercapture" && event.target !== stage) return;
      if (!drag || drag.id !== event.pointerId) return;
      if (dragged.current) {
        const coast =
          !reduced.matches && event.type === "pointerup" && event.timeStamp - drag.time < 90
            ? clamp((drag.velocity * 95) / pitch, 0.44)
            : 0;
        const delta = position - drag.start;
        const origin = Math.round(drag.start);
        let snap = Math.round(position + coast);
        // A flick shorter than a single book should never skip the next cover.
        if (Math.abs(delta) < 1.05) snap = origin + clamp(snap - origin, 1);
        if (Math.abs(delta) > 0.18 && snap === origin) snap += Math.sign(delta);
        settle(snap);
      }
      delete stage.dataset.dragging;
      drag = null;
    }
    function leave(event: PointerEvent) {
      if (!dragged.current) release(event);
    }
    function wheel(event: WheelEvent) {
      if (stage.dataset.ready !== "true") return;
      if (event.ctrlKey || drag || (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)))
        return;
      const dx = event.deltaX || event.deltaY;
      if (!dx) return;
      event.preventDefault();
      cancelAnimationFrame(raf);
      raf = last = 0;
      position = destination = position + clamp((dx * (event.deltaMode === 1 ? 16 : 1)) / pitch, 0.72);
      render();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(() => settle(position), 130);
    }
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", release);
    stage.addEventListener("lostpointercapture", release);
    stage.addEventListener("wheel", wheel, { passive: false });
    return () => {
      clearTimeout(wheelEnd);
      cancelAnimationFrame(raf);
      resize.disconnect();
      reveal?.disconnect();
      window.removeEventListener("resize", measure);
      stage.removeEventListener("focusin", showBooks);
      compact.removeEventListener("change", measure);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", release);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", release);
      stage.removeEventListener("lostpointercapture", release);
      stage.removeEventListener("wheel", wheel);
    };
  }, []);

  return (
    <section
      id="cases"
      className="work-shelf"
      aria-labelledby="shelf-heading"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        turn.current(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="shelf-title wrap">
        <h2 id="shelf-heading">업무별 문제 해결 사례</h2>
      </div>
      <div className="shelf-window">
        <div ref={rack} className="book-stage" role="group" aria-label={`업무 카드 ${total}장`}>
          {roles.map((role, i) => (
            <div key={role.id} data-case={role.id} className="book-slot">
              <button
                type="button"
                className="book"
                aria-label={role.name + " 상세 보기"}
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (dragged.current && event.detail > 0) return;
                  onOpen(i, event.currentTarget);
                }}
              >
                <span className="book-block" aria-hidden="true" />
                <span className="book-edge left" aria-hidden="true">
                  <span>{role.name}</span>
                </span>
                <span className="book-edge right" aria-hidden="true" />
                <span className="book-cover">
                  <strong>{role.name}</strong>
                  <span className="book-description">{role.cover}</span>
                  {role.art === "mascot" ? (
                    <Mascot />
                  ) : (
                    <img src={`/img/roles/${role.art}.webp`} width={840} height={740} alt="" draggable={false} />
                  )}
                  <span className="book-action">
                    <Icon name="arrow-up-right" />
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="shelf-controls">
        <button type="button" aria-label="이전 카드" onClick={() => turn.current(-1)}>
          <Icon name="arrow-right" mod="previous" />
        </button>
        <span>좌우로 넘기기</span>
        <button type="button" aria-label="다음 카드" onClick={() => turn.current(1)}>
          <Icon name="arrow-right" />
        </button>
      </div>
    </section>
  );
}
