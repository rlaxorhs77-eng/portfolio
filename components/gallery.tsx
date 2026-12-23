"use client";

import { useContext, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { DeviceLink } from "./work-showcase";
import { Cutaway } from "./cutaway";
import { ZoomPhoto } from "./zoom-photo";
import { aed, award, competition, erd, gas, type Photo, watch, watchMiniApp, youtube } from "@/content/project";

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
      <ZoomPhoto photo={award}>
        <p>2026. 8. 3.　팀 VitAlGuard · {award.caption}</p>
      </ZoomPhoto>
    </MediaDialog>
  );
}

export function AwardPhoto() {
  const photo = {
    src: "/img/ceremony.webp",
    caption: "2026. 8. 3. 정부대전청사 · 사진 제공 조달청",
    alt: "백승보 조달청장과 공공조달데이터·AI 활용 창업경진대회 수상자들의 기념사진",
  };
  return (
    <MediaDialog
      label="시상식 기념사진 크게 보기"
      className="ceremony-photo"
      trigger={
        <>
          <img src={photo.src} width="5238" height="2789" alt={photo.alt} loading="lazy" />
          <span className="expand"><Icon name="arrow-up-right" /></span>
        </>
      }
    >
      <ZoomPhoto photo={photo}><p>{photo.caption}</p></ZoomPhoto>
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
  variant: "watch" | "watch-mini" | "tablet" | "device" | "diagram" | "chatbot";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [featured, setFeatured] = useState(0);
  const thumb = variant === "tablet" || variant === "chatbot";
  const diagram = variant === "diagram";
  const photo = items[selected];
  function display(i: number) {
    setSelected(i);
    setOpen(true);
    ref.current?.showModal();
  }
  function move(step: number) {
    const i = (selected + step + items.length) % items.length;
    setSelected(i);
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
          <img
            loading="lazy"
            src={items[featured].src}
            width={variant === "tablet" ? 1800 : undefined}
            height={variant === "tablet" ? 1125 : undefined}
            alt={items[featured].alt}
          />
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
            <ZoomPhoto key={photo.src} photo={photo}>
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
            </ZoomPhoto>
          </div>
        )}
      </dialog>
    </div>
  );
}

export function WatchGallery() {
  const [mini, setMini] = useState(true);
  return (
    <div className="watch-media">
      <div className="choices" role="group" aria-label="워치 화면 선택">
        <button type="button" aria-pressed={mini} onClick={() => setMini(true)}>
          학습용 미니앱
        </button>
        <button type="button" aria-pressed={!mini} onClick={() => setMini(false)}>
          갤럭시 워치 서비스
        </button>
      </div>
      {mini ? (
        <Gallery key="mini" label="Apple Watch 학습용 미니앱" variant="watch-mini" items={watchMiniApp} />
      ) : (
        <Gallery key="service" label="갤럭시 워치 서비스 화면" variant="watch" items={watch} />
      )}
      <p className="caption">
        {mini ? (
          "Apple Watch 시뮬레이터에서 실행한 테스트용 미니앱"
        ) : (
          <>
            갤럭시 워치 앱 안의 모델 기계학습을 맡아서 했습니다.
            <br />
            서비스 화면과 모듈 연동은 팀원이 맡아서 했습니다.
          </>
        )}
      </p>
    </div>
  );
}

type Stories = { gasStory: ReactNode; aedStory: ReactNode };

export function Hardware(props: Stories) {
  const route = useContext(DeviceLink);
  return <DeviceTabs key={route} {...props} initialUnit={route.startsWith("aed") ? 1 : 0} />;
}

function DeviceTabs({ gasStory, aedStory, initialUnit }: Stories & { initialUnit: number }) {
  const [unit, setUnit] = useState(initialUnit);
  return (
    <div className="wrap case device-case">
      <div className="choices" role="group" aria-label="장치별 사례와 사진 선택">
        {["GasPod", "AED-alert"].map((name, i) => (
          <button type="button" key={name} aria-pressed={unit === i} onClick={() => setUnit(i)}>
            {name}
          </button>
        ))}
      </div>
      {unit ? aedStory : gasStory}
      <div className="devices">
        <Gallery key={unit} variant="device" label={unit ? "AED-alert" : "GasPod"} items={unit ? aed : gas} />
        <Cutaway device={unit ? "aed" : "gas"} />
      </div>
    </div>
  );
}

export function Diagram() {
  return <Gallery label="데이터베이스 관계도" variant="diagram" items={[erd]} />;
}
