"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent, type CSSProperties } from "react";
import { roles } from "@/content/project";
import { Icon } from "./icon";
import { RoleObject } from "./role-object";

const count = roles.length;
const bound = (value: number) => Math.max(0, Math.min(count - 1, value));

export function WorkLanding({ onOpen }: { onOpen: (index: number, trigger: HTMLElement) => void }) {
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stops = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [scene, setScene] = useState({ current: 0, last: 0 });
  const [entered, setEntered] = useState(false);
  const active = scene.current;
  const role = roles[active];
  const select = useCallback((next: number) => {
    setScene((old) => (old.current === next ? old : { current: next, last: old.current }));
  }, []);

  // One marker per role crosses a narrow band below the site header. The
  // browser owns vertical scrolling, including fast scrolling past the stage.
  useEffect(() => {
    const holder = runway.current!;
    const panel = stage.current!;
    const track = stops.current!;
    const intro = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.44) {
          setEntered(true);
          intro.disconnect();
        }
      },
      { threshold: 0.44 },
    );
    intro.observe(panel);
    let progress: IntersectionObserver | undefined;
    function connect() {
      progress?.disconnect();
      const distance = track.offsetHeight / count;
      if (!distance) return;
      const top = parseFloat(getComputedStyle(panel).top);
      const update = () => {
        const index = Math.round((top - holder.getBoundingClientRect().top) / distance);
        select(bound(index));
      };
      progress = new IntersectionObserver(update, {
        rootMargin: `-${top}px 0px -${Math.max(0, innerHeight - top - 2)}px 0px`,
      });
      for (const step of track.children) progress.observe(step);
      update();
    }
    const size = new ResizeObserver(connect);
    size.observe(holder);
    window.addEventListener("resize", connect);
    return () => {
      intro.disconnect();
      progress?.disconnect();
      size.disconnect();
      window.removeEventListener("resize", connect);
    };
  }, [select]);

  function choose(index: number) {
    const next = (index + count) % count;
    const distance = stops.current!.offsetHeight / count;
    if (distance) {
      const top = parseFloat(getComputedStyle(stage.current!).top);
      // Keep the scroll position and selected role in sync without a trip
      // through intermediate slides when the visitor chooses a role directly.
      window.scrollTo({
        top: scrollY + runway.current!.getBoundingClientRect().top - top + next * distance,
        behavior: "instant",
      });
    }
    select(next);
  }
  function swipe(event: TouchEvent) {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) choose(active + (dx < 0 ? 1 : -1));
    touch.current = null;
  }

  return (
    <div className="work-landing" ref={runway} style={{ "--role-count": count } as CSSProperties}>
      <div ref={stops} className="role-stops" aria-hidden="true">
        {roles.map((item) => (
          <div key={item.id} />
        ))}
      </div>
      <div
        className="work-stage"
        ref={stage}
        data-was={roles[scene.last].id}
        data-entered={entered || undefined}
        data-current={role.id}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            choose(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div key={role.id} aria-hidden="true" className="stage-color" />
        <div className="wrap stage-inner">
          <div className="work-title">
            <h2 id="work-heading">제가 맡은 일</h2>
            <p>
              VitAlGuard <span>2인 팀</span> 2026. 06 – 10
            </p>
          </div>
          <div
            className="role-display"
            onTouchStart={(event) => {
              const first = event.touches[0];
              touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
            }}
            onTouchEnd={swipe}
            onTouchCancel={() => (touch.current = null)}
          >
            <div className="role-art" key={role.art} aria-hidden="true">
              <span className="art-word">{role.word}</span>
              <RoleObject art={role.art} animate={entered} />
            </div>
            <div className="role-copy" aria-live="polite" aria-atomic="true">
              <div key={role.id}>
                <h3>{role.name}</h3>
                <dl className="role-summary">
                  {role.summary.map(([subject, detail]) => (
                    <div key={subject}>
                      <dt>{subject}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a
                className="role-link"
                href={"#" + role.id}
                aria-label={role.name + " 사례 보기"}
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  onOpen(active, event.currentTarget);
                }}
              >
                사례 보기 <Icon name="arrow-right" mod="down" />
              </a>
            </div>
          </div>
          <nav className="role-controls" aria-label="담당 업무 선택">
            <div className="role-select">
              {roles.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => choose(i)}
                  aria-label={item.name}
                  aria-pressed={active === i}
                >
                  <span aria-hidden="true">0{i + 1}</span>
                  <span className="tab-name">{item.name}</span>
                  <span className="tab-short">{item.name.replace("현장 ", "").replace("담당관 ", "")}</span>
                </button>
              ))}
              <span
                aria-hidden="true"
                className="role-line"
                style={{ transform: `translateX(${active * 100}%)` }}
              />
            </div>
            <div className="stage-arrows">
              <button type="button" onClick={() => choose(active - 1)} aria-label="이전 업무">
                <Icon name="arrow-right" mod="previous" />
              </button>
              <button type="button" onClick={() => choose(active + 1)} aria-label="다음 업무">
                <Icon name="arrow-right" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
