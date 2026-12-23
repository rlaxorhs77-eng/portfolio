"use client";

import { useEffect, useRef } from "react";
import { AwardPhoto } from "./gallery";
import { Icon } from "./icon";

export function Closing() {
  const scene = useRef<HTMLDivElement>(null);
  const award = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.intersectionRatio >= 0.18) el.dataset.reveal = "on";
        else if (!entry.isIntersecting) el.dataset.reveal = "ready";
      }
    }, { threshold: [0, 0.18] });
    observer.observe(scene.current!);
    observer.observe(award.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="ceremony">
        <div className="wrap award-scene" ref={award}>
          <div className="award-title">
            <p><Icon name="trophy" /> 조달청장상 · 아이디어 기획 부문</p>
            <h2>VitAlGuard <strong>대상 수상</strong></h2>
            <p>2026년 공공조달데이터·AI 활용 창업경진대회</p>
            <a href="https://www.pps.go.kr/kor/bbs/view.do?bbsSn=2608030008&key=00634" target="_blank" rel="noreferrer">
              조달청 보도자료 <Icon name="arrow-up-right" />
            </a>
          </div>
          <figure>
            <AwardPhoto />
            <figcaption>
              <span>2026. 8. 3. 정부대전청사</span>
              <span>사진 제공 조달청 · 공공누리 제1유형</span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="closing" ref={scene}>
        <div className="closing-plan" aria-hidden="true">
          <img src="/img/gaspod-drawing.svg" width="680" height="680" loading="lazy" alt="" />
          <img src="/img/aed-alert-drawing.svg" width="680" height="680" loading="lazy" alt="" />
        </div>
        <p className="closing-line">
          <span>어제 현장에서 배운 것이</span>{" "}
          <span><strong>내일 우리 제품의 강점</strong>이 되도록 하겠습니다.</span>
        </p>
      </div>
    </>
  );
}
