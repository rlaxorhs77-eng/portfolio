"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { skillGroups as groups } from "@/content/skills";
import { UiIcon } from "./ui-icon";
import database from "./skill-art/data.webp";
import security from "./skill-art/security.webp";
import hardware from "./skill-art/hardware.webp";
import chatbot from "./skill-art/llm.webp";
import watch from "./skill-art/ml.webp";
import tablet from "./skill-art/app.webp";

type Field = (typeof groups)[number]["id"];
const visuals = {
  data:     { code: "DB",  image: database, paper: "#cde5d6", ink: "#265b40" },
  security: { code: "TLS", image: security, paper: "#f2d9d5", ink: "#943b47" },
  hardware: { code: "IoT", image: hardware, paper: "#f3ddc4", ink: "#865135" },
  llm:      { code: "AI",  image: chatbot,  paper: "#ccdfeb", ink: "#26556a" },
  ml:       { code: "ML",  image: watch,    paper: "#e0d9f2", ink: "#594b7d" },
  app:      { code: "APP", image: tablet,   paper: "#eddfc0", ink: "#75502c" },
} satisfies Record<Field, { code: string; image: typeof database; paper: string; ink: string }>;

function SkillArt({ field }: { field: Field }) {
  const [failed, setFailed] = useState(false);
  const { code, image } = visuals[field];
  return <div className="skill-art" data-code={code}>
    <strong aria-hidden="true">{code}</strong>
    {failed ? <div className="skill-art-error">
      <p>대표 이미지를 불러오지 못했습니다.</p>
      <button type="button" onClick={() => setFailed(false)}>다시 불러오기</button>
    </div> : <img src={image.src} width={image.width} height={image.height} alt=""
      loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />}
  </div>;
}

function SkillItems({ index, cards = false }: { index: number; cards?: boolean }) {
  return <ul className={cards ? "skill-items" : "skill-lines"}>
    {groups[index].items.map(item => <li key={item.name}>
      <span className="skill-logo"><UiIcon name={item.icon} /></span>
      <span><strong>{item.name}</strong><small>{item.detail}</small></span>
    </li>)}
  </ul>;
}

const count = groups.length;
const number = (value: number) => String(value).padStart(2, "0");

export function SkillStack() {
  const [all, setAll] = useState(false);
  const [filter, setFilter] = useState<Field | "all">("all");
  const [slide, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const { index, previous, direction } = slide;
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const group = groups[index];
  if (!group) return <p>아직 등록된 기술이 없습니다. <a href="#프로젝트">프로젝트 보기</a></p>;

  function move(step: number) {
    setSlide(current => ({
      index: (current.index + step + count) % count,
      previous: current.index,
      direction: Math.sign(step),
    }));
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    move(step);
    const tabs = (event.target as HTMLElement).closest(".skill-tabs");
    tabs?.querySelectorAll("button")[(index + step + count) % count].focus({ preventScroll: true });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.parentElement?.focus({ preventScroll: true });
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const from = drag.current;
    if (!from || from.id !== event.pointerId) return;
    drag.current = null;
    const dx = event.clientX - from.x;
    const dy = event.clientY - from.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  function showAll() {
    setSlide({ index, previous: -1, direction: 1 });
    setFilter("all");
    setAll(true);
  }

  const theme = visuals[group.id];
  return <div className="skill-stack" data-mode={all ? "all" : "slides"}>
    <div className="skill-views" role="group" aria-label="기술 스택 보기 방식">
      <button type="button" aria-pressed={!all} onClick={() => setAll(false)}>슬라이드</button>
      <button type="button" aria-pressed={all} onClick={showAll}>전체 보기</button>
    </div>

    {!all && <div className="skill-deck" role="region" aria-label="기술 분야" aria-roledescription="슬라이드"
      tabIndex={0} onKeyDown={navigate} data-direction={direction}
      style={{ "--paper": theme.paper, "--tone": theme.ink } as CSSProperties}>
      <div className="skill-tabs" role="group" aria-label="기술 분야 바로가기">
        {groups.map((g, i) => <button key={g.id} type="button" aria-pressed={i === index}
          onClick={() => { if (i !== index) move(i - index); }}>{g.name}</button>)}
      </div>
      <div className="skill-stage" onPointerDown={startDrag} onPointerUp={finishDrag}
        onLostPointerCapture={() => { drag.current = null; }}>
        {groups.map((g, i) => <article key={g.id} className="skill-slide" inert={i !== index}
          aria-hidden={i !== index} aria-label={`${i + 1} / ${count}`}
          data-phase={i === index ? "current" : i === previous ? "outgoing" : "idle"}
          style={{ "--background": visuals[g.id].paper, "--ink": visuals[g.id].ink } as CSSProperties}>
          <div className="skill-copy">
            <h3>{g.name}</h3>
            <p>{g.description}</p>
            <SkillItems index={i} />
          </div>
          <SkillArt field={g.id} />
        </article>)}
      </div>
      <div className="skill-controls">
        <button type="button" aria-label="이전 기술 분야" onClick={() => move(-1)}>
          <UiIcon name="arrow" />
        </button>
        <div className="skill-count" aria-hidden="true">
          <strong>{number(index + 1)}</strong>
          <span><i style={{ width: ((index + 1) / count) * 100 + "%" }} /></span>
          {number(count)}
        </div>
        <button type="button" aria-label="다음 기술 분야" onClick={() => move(1)}>
          <UiIcon name="arrow" />
        </button>
      </div>
    </div>}

    <div className="skill-list">
      <div className="skill-filters" role="group" aria-label="기술 분야 필터">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>전체</button>
        {groups.map((g, i) => <button type="button" key={g.id} aria-pressed={filter === g.id}
          onClick={() => { setFilter(g.id); setSlide({ index: i, previous: -1, direction: 1 }); }}>{g.name}</button>)}
      </div>
      <div className="skill-groups">
        {groups.map((g, i) => <div className="skill-group" key={g.id} data-field={g.id}
          hidden={filter !== "all" && filter !== g.id}>
          <div className="skill-group-heading"><h3>{g.name}</h3><p>{g.description}</p></div>
          <SkillItems index={i} cards />
        </div>)}
      </div>
    </div>
    <span className="sr-only" aria-live="polite" aria-atomic="true">
      {all && filter === "all" ? "전체 기술 분야" : `${index + 1}번째, ${group.name}. ${group.items.map(item => item.name).join(", ")}`}
    </span>
  </div>;
}
