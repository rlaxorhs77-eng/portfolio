import { useState } from "react";
import { skillGroups } from "@/content/skills";
import { assets } from "@/content/assets";
import { UiIcon } from "../ui-icon";

export function RoomSkills() {
  const [index, setIndex] = useState(0);
  const group = skillGroups[index];
  return (
    <section className="room-shelf-card room-skills" aria-label="액자2 기술 스택">
      <h3>기술 스택</h3>
      <div className="room-skill-sheet" aria-live="polite">
        <h4>{group.name}</h4>
        <p>{group.description}</p>
        <ul>
          {group.items.map((item) => (
            <li key={item.name}>
              <UiIcon name={item.icon} />
              <span>
                <strong>{item.name}</strong>
                <small>{item.detail}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="room-album-nav">
        <button
          type="button"
          aria-label="이전 기술 분야"
          onClick={() => setIndex((index + skillGroups.length - 1) % skillGroups.length)}
        >
          ‹
        </button>
        <span>
          {index + 1} / {skillGroups.length}
        </span>
        <button
          type="button"
          aria-label="다음 기술 분야"
          onClick={() => setIndex((index + 1) % skillGroups.length)}
        >
          ›
        </button>
      </div>
    </section>
  );
}

export function RoomAward() {
  const certificate = assets.grandPrize;
  return (
    <section className="room-shelf-card room-award" aria-label="조달청 대상 상장">
      <h3>대상 · 조달청장상</h3>
      <figure>
        <img
          src={certificate.src}
          width={certificate.width}
          height={certificate.height}
          alt={certificate.alt}
        />
        <figcaption>
          공공조달데이터·AI 활용 창업경진대회
          <br />
          <strong>아이디어 기획 부문 · VitAlGuard 팀</strong>
        </figcaption>
      </figure>
      <a className="room-panel-action" href={certificate.src} target="_blank" rel="noopener noreferrer">
        상장 크게 보기 ↗
      </a>
    </section>
  );
}
