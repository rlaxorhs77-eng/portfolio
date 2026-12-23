"use client";

import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { aed, award, competition, erd, gas, type Photo, youtube } from "@/content/project";

function Close() {
  return (
    <button
      type="button"
      className="close"
      aria-label="닫기"
      onClick={(e) => e.currentTarget.closest("dialog")?.close()}
    />
  );
}

function MediaDialog({
  label,
  children,
  trigger,
  className,
  video = false,
}: {
  label: string;
  children: ReactNode;
  trigger: ReactNode;
  className: string;
  video?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => {
          setActive(true);
          ref.current?.showModal();
        }}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        className={video ? "film" : "certificate"}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
        onClose={() => setActive(false)}
      >
        <div className="dialog-body">
          <div className="dialog-top">
            <strong>{video ? "VitAlGuard 팀 시연 영상" : competition}</strong>
            <Close />
          </div>
          {active && children}
        </div>
      </dialog>
    </>
  );
}

export function Award() {
  return (
    <MediaDialog
      className="award"
      label={competition + " 대상 상장 보기"}
      trigger={
        <>
          <Icon name="trophy" />
          대상 수상(조달청장상)<span className="award-extra"> · 2026 공공조달데이터·AI 활용 창업경진대회</span>
          <Icon name="arrow-up-right" />
        </>
      }
    >
      <img src={award.src} alt={award.alt} />
      <p>2026. 8. 3.　팀 VitAlGuard · {award.caption}</p>
    </MediaDialog>
  );
}

export function Demo() {
  return (
    <MediaDialog
      label="팀 시연 영상 보기, 3분 37초"
      className="play"
      video
      trigger={
        <>
          <span className="triangle" />
          시연 영상 보기<span className="runtime">03:37</span>
        </>
      }
    >
      <video
        autoPlay
        controls
        playsInline
        preload="none"
        src="/demo.mp4"
        aria-label="VitAlGuard 팀 시연, 한국어 자막 포함"
      />
      <div className="film-note">
        <p>실물 사진과 서비스 화면, AI로 연출한 장면을 조합한 팀 영상입니다.</p>
        <a className="link" href={youtube} target="_blank" rel="noreferrer">
          YouTube에서 보기
          <Icon name="arrow-up-right" />
        </a>
      </div>
    </MediaDialog>
  );
}

export function Gallery({
  items,
  label,
  variant,
}: {
  items: Photo[];
  label: string;
  variant: "watch" | "tablet" | "device" | "diagram";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  const [featured, setFeatured] = useState(0);
  const thumb = variant === "tablet";
  const diagram = variant === "diagram";
  const photo = items[selected];
  function display(i: number) {
    setSelected(i);
    setOpen(true);
    setZoom(false);
    ref.current?.showModal();
  }
  function move(step: number) {
    const i = (selected + step + items.length) % items.length;
    setSelected(i);
    setZoom(false);
    if (thumb) setFeatured(i);
  }
  return (
    <div className={`gallery ${variant}`} role="group" aria-label={label}>
      {thumb && (
        <button
          type="button"
          aria-label={items[featured].caption + " 크게 보기"}
          className="feature"
          onClick={() => display(featured)}
          aria-haspopup="dialog"
        >
          <img loading="lazy" src={items[featured].src} width="1800" height="1125" alt={items[featured].alt} />
          <span className="expand">
            <Icon name="arrow-up-right" />
          </span>
        </button>
      )}
      <div className="grid-shots">
        {items.map(({ src, alt, caption }, i) => (
          <button
            key={src}
            className="shot"
            type="button"
            onClick={() => (thumb ? setFeatured(i) : display(i))}
            aria-pressed={thumb ? featured === i : undefined}
            aria-haspopup={thumb ? undefined : "dialog"}
            aria-label={caption + (thumb ? " 선택" : " 크게 보기")}
          >
            {!thumb && (
              <span className="frame">
                <img src={src} alt={alt} loading="lazy" />
                {diagram && (
                  <span className="expand">
                    <Icon name="arrow-up-right" />
                  </span>
                )}
              </span>
            )}
            <span>{caption}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={ref}
        aria-label={label + " 확대 보기"}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        {open && (
          <div className="dialog-body">
            <div className="dialog-top">
              <strong aria-live="polite">{photo.caption}</strong>
              <Close />
            </div>
            <div key={photo.src} className={zoom ? "enlarged zoom" : "enlarged"}>
              <button
                type="button"
                aria-label={zoom ? "원래 크기로" : "더 크게 보기"}
                onClick={() => setZoom(!zoom)}
              >
                <img src={photo.src} alt={photo.alt} />
              </button>
            </div>
            <div className="gallery-bottom">
              {items.length > 1 && (
                <button aria-label="이전 사진" type="button" onClick={() => move(-1)}>
                  <Icon name="arrow-right" mod="previous" />
                </button>
              )}
              <span>
                {items.length > 1 ? `${selected + 1} / ${items.length}` : "현장 중심의 주요 관계 9개"}
              </span>
              {items.length > 1 && (
                <button aria-label="다음 사진" type="button" onClick={() => move(1)}>
                  <Icon name="arrow-right" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export function Hardware() {
  const [unit, setUnit] = useState(0);
  return (
    <div className="devices">
      <div className="choices" role="group" aria-label="장치 사진 선택">
        {["GasPod", "AED-alert"].map((name, i) => (
          <button type="button" key={name} aria-pressed={unit === i} onClick={() => setUnit(i)}>
            {name}
          </button>
        ))}
      </div>
      <Gallery key={unit} variant="device" label={unit ? "AED-alert" : "GasPod"} items={unit ? aed : gas} />
      <p className="caption" aria-live="polite">
        {unit ? "제세동기 배터리와 전극 패드 상태를 알리는 경광등과 부저" : "가스와 온습도를 측정하고 빛과 소리로 알리는 시제품"}
      </p>
    </div>
  );
}

export function Diagram() {
  return <Gallery label="데이터베이스 관계도" variant="diagram" items={[erd]} />;
}
