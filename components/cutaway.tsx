"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { cutaways, type Part } from "@/content/cutaways";
import { DeviceLink } from "./work-showcase";
import { Icon } from "./icon";
import { ZoomPhoto } from "./zoom-photo";

function leader({ x, y, side, level }: Part) {
  // The 100 x 100 image is centred inside the 192 x 100 diagram.
  const dx = side === "left" ? -1 : 1;
  const end = side === "left" ? 44.5 : 147.5;
  const run = Math.min(Math.abs(y - level) * 0.9, Math.abs(x + 46 - end) - 4);
  return `M ${x + 46} ${y} L ${x + 46 + run * dx} ${level} H ${end}`;
}

function Pins({ parts }: { parts: Part[] }) {
  const [chosen, setChosen] = useState(0);
  const [highlight, setHighlight] = useState<number | null>(null);
  const point = parts[chosen];
  const choose = (i: number) => setChosen((i + parts.length) % parts.length);
  return (
    <>
      <div className="cut-guides" data-highlight={highlight !== null}>
        <svg className="cut-leaders" viewBox="0 0 192 100" aria-hidden="true">
          {parts.map((p, i) => (
            <g key={p.name} className={highlight === i ? "lit" : undefined}>
              <path d={leader(p)} stroke="white" strokeWidth="3.5" />
              <path d={leader(p)} stroke="currentColor" strokeWidth="1.35" />
              <circle
                cx={p.x + 46}
                cy={p.y}
                r={highlight === i ? 1.18 : 0.86}
                fill="currentColor"
                stroke="white"
                strokeWidth=".32"
              />
            </g>
          ))}
        </svg>
        {parts.map((p, i) => (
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
        {parts.map((p, i) => (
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
            d={`M${point.x} ${point.y} L${point.side === "left" ? 3 : 97} ${point.y + 5} V96 Q${point.side === "left" ? 3 : 97} 101 ${point.side === "left" ? 9 : 91} 101 H50 V106`}
          />
        </svg>
        <div className="cut-float" aria-live="polite">
          <b>{point.name}</b>
          <span>{point.use}</span>
        </div>
        <div className="pin-navigation">
          <button type="button" aria-label="이전 부품" onClick={() => choose(chosen - 1)}>
            <Icon name="arrow-right" mod="previous" />
          </button>
          <span>
            부품 {chosen + 1} / {parts.length}
          </span>
          <button type="button" aria-label="다음 부품" onClick={() => choose(chosen + 1)}>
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
              <Pins parts={model.parts} />
            </div>
          )}
          <p className="cut-source">
            설계 도면과 실물 사진을 바탕으로 재구성한 부품 배치도입니다. 배선은 생략했습니다.
          </p>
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
