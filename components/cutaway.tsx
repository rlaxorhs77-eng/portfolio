"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { cutaways, type Callout } from "@/content/cutaways";
import { DeviceLink } from "./work-showcase";
import { Icon } from "./icon";
import { ZoomPhoto } from "./zoom-photo";

function branches({ x, y, targets }: Callout) {
  return targets?.map((p) => `M${x} ${y} ${p.via} L${p.x} ${p.y}`).join(" ") ?? "";
}

function leader(p: Callout) {
  const { x, y, side, level } = p;
  const dx = side === "left" ? -1 : 1;
  const end = side === "left" ? -1.5 : 101.5;
  const run = Math.min(Math.abs(y - level) * 0.9, Math.abs(x - end) - 4);
  return `M ${x} ${y} L ${x + run * dx} ${level} H ${end} ${branches(p)}`;
}

function Pins({ notes }: { notes: Callout[] }) {
  const [chosen, setChosen] = useState(0);
  const [highlight, setHighlight] = useState<number | null>(null);
  const point = notes[chosen];
  const choose = (i: number) => setChosen((i + notes.length) % notes.length);
  return (
    <>
      <div className="cut-guides" data-highlight={highlight !== null}>
        <svg className="cut-leaders" viewBox="0 0 192 100" aria-hidden="true">
          {notes.map((p, i) => (
            <g key={p.name} transform="translate(46 0)" className={highlight === i ? "lit" : undefined}>
              <path d={leader(p)} stroke="white" strokeWidth="3.5" />
              <path d={leader(p)} stroke="currentColor" strokeWidth="1.35" />
              {(p.targets ?? [p]).map((anchor) => (
                <circle
                  key={anchor.x}
                  cx={anchor.x}
                  cy={anchor.y}
                  r={highlight === i ? 1.18 : 0.86}
                  fill="currentColor"
                  stroke="white"
                  strokeWidth=".32"
                />
              ))}
            </g>
          ))}
        </svg>
        {notes.map((p, i) => (
          <button
            type="button"
            className={`cut-note ${p.side} ${highlight === i ? "lit" : ""}`}
            key={p.name}
            style={{ top: p.level + "%" }}
            onPointerEnter={() => setHighlight(i)}
            onPointerLeave={() => setHighlight(null)}
            onFocus={() => setHighlight(i)}
            onBlur={() => setHighlight(null)}
            onClick={() => setHighlight(i)}
          >
            <b>{p.name}</b>
            <span>{p.use}</span>
          </button>
        ))}
      </div>
      <div className="cut-compact">
        <div className="pin-map">
          {notes.map((p, i) => (
            <button
              className="cut-pin"
              key={p.name}
              type="button"
              aria-label={p.name}
              aria-pressed={chosen === i}
              style={{ top: p.y + "%", left: p.x + "%" }}
              onClick={() => choose(i)}
            >
              {i + 1}
            </button>
          ))}
          <svg aria-hidden="true" className="mobile-leader" viewBox="0 0 100 100">
            <path
              d={`M${point.x} ${point.y} L${point.side === "left" ? 3 : 97} ${point.y + 5} V96 Q${point.side === "left" ? 3 : 97} 101 ${point.side === "left" ? 9 : 91} 101 H50 V106 ${branches(point)}`}
            />
            {point.targets?.map(({ x, y }) => (
              <circle key={x} cx={x} cy={y} r="1.55" fill="#116148" stroke="white" strokeWidth=".5" />
            ))}
          </svg>
        </div>
        <div className="cut-float" aria-live="polite">
          <b>{point.name}</b>
          <span>{point.use}</span>
        </div>
        <div className="pin-navigation">
          <button type="button" aria-label="이전 설명" onClick={() => choose(chosen - 1)}>
            <Icon name="arrow-right" mod="previous" />
          </button>
          <span>
            설명 {chosen + 1} / {notes.length}
          </span>
          <button type="button" aria-label="다음 설명" onClick={() => choose(chosen + 1)}>
            <Icon name="arrow-right" />
          </button>
        </div>
      </div>
    </>
  );
}

export function Cutaway({ device }: { device: keyof typeof cutaways }) {
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const zoomPanel = useRef<HTMLDialogElement>(null);
  const model = cutaways[device];
  const route = useContext(DeviceLink);
  const autoOpen = useRef(route === device + "-cutaway");
  useEffect(() => {
    if (!autoOpen.current) return;
    const tick = requestAnimationFrame(() => {
      if (panel.current?.closest(".case-panel[open]")) {
        setVisible(true);
        panel.current.showModal();
      }
    });
    return () => cancelAnimationFrame(tick);
  }, []);
  return (
    <div className="cut-link">
      <button
        type="button"
        className="cut-trigger"
        aria-haspopup="dialog"
        aria-label={model.title + " 보러가기"}
        onClick={() => {
          setVisible(true);
          panel.current?.showModal();
        }}
      >
        단면도 보러가기
        <Icon name="arrow-up-right" />
      </button>
      <dialog
        ref={panel}
        className="cutaway"
        aria-label={model.title}
        onClick={(e) => {
          if (e.target === e.currentTarget) panel.current?.close();
        }}
        onClose={(e) => {
          if (e.target === e.currentTarget) setVisible(false);
        }}
      >
        <div className="cut-paper">
          <div className="cut-top">
            <h4>{model.title}</h4>
            <button
              className="cut-enlarge"
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setZoom(true);
                zoomPanel.current?.showModal();
              }}
            >
              확대 보기
              <Icon name="arrow-up-right" />
            </button>
            <button
              className="close"
              type="button"
              aria-label="단면도 닫기"
              onClick={() => panel.current?.close()}
            />
          </div>
          {visible && (
            <div className="cut-board">
              <img className="cut-model" src={model.src} alt={model.alt} width="1800" height="1800" />
              <Pins key={device} notes={model.notes} />
            </div>
          )}
        </div>
        <dialog
          ref={zoomPanel}
          className="cut-zoom"
          aria-label={model.title + " 확대"}
          onClick={(e) => {
            if (e.target === e.currentTarget) zoomPanel.current?.close();
          }}
          onClose={() => setZoom(false)}
        >
          <div className="dialog-body">
            <div className="dialog-top">
              <strong>{model.title}</strong>
              <button
                className="close"
                type="button"
                aria-label="확대 닫기"
                onClick={() => zoomPanel.current?.close()}
              />
            </div>
            {zoom && (
              <ZoomPhoto photo={{ src: model.src, caption: model.title, alt: model.alt }}>
                <span>{model.title}</span>
              </ZoomPhoto>
            )}
          </div>
        </dialog>
      </dialog>
    </div>
  );
}
