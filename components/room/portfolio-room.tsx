"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Exhibit, RoomControls, RoomView } from "./room-scene";
import { personas, seasons, exhibitNames, deskNotes, type Persona, type Season } from "./room-content";
import { RoomGallery } from "./room-gallery";
import { RoomPlayer } from "./room-player";
import { video as film } from "@/content/media";

type State = "preview" | "loading" | "ready" | "simple";
export function PortfolioRoom() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const controls = useRef<RoomControls | null>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [persona, setPersona] = useState<Persona>("Panda");
  const [season, setSeason] = useState<Season>("Spring");
  const selected = useRef({ persona, season });
  const pausedByVisitor = useRef(false);
  const wasVisible = useRef(true);
  const [interactive, setInteractive] = useState(false);
  const [entered, setEntered] = useState(false);
  const [state, setState] = useState<State>("preview");
  const [view, setView] = useState<RoomView>("room");
  const [near, setNear] = useState<Exhibit | null>(null);
  const [mediaError, setMediaError] = useState(false);
  const weather = seasons.find((s) => s.id === season)!;
  useEffect(() => setInteractive(true), []);
  useEffect(() => {
    selected.current.persona = persona;
    controls.current?.setPersona(persona);
  }, [persona]);
  useEffect(() => {
    selected.current.season = season;
    controls.current?.setSeason(season);
  }, [season]);

  function enter() {
    if (entered) return;
    const v = video.current;
    if (v) {
      v.muted = true;
      v.src = "/room/vitalguard.mp4";
      void v.play().catch(() => {});
    }
    setEntered(true);
    setState("loading");
  }
  useEffect(() => {
    if (!entered || !canvas.current || !video.current) return;
    const el = canvas.current,
      v = video.current;
    const abort = new AbortController();
    let game: RoomControls | null = null;
    void import("./room-scene")
      .then((m) => m.createRoom(el, v, abort.signal, setView, setNear))
      .then((result) => {
        if (abort.signal.aborted) {
          result.dispose();
          return;
        }
        game = result;
        controls.current = result;
        result.setPersona(selected.current.persona);
        result.setSeason(selected.current.season);
        setState("ready");
        el.focus({ preventScroll: true });
      })
      .catch(() => {
        if (!abort.signal.aborted) setState("simple");
      });
    const syncPlay = () => {
      if (document.hidden || !wasVisible.current) {
        v.pause();
        return;
      }
      if (!pausedByVisitor.current) void v.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([e]) => {
      wasVisible.current = e.isIntersecting;
      syncPlay();
    });
    if (stage.current) observer.observe(stage.current);
    document.addEventListener("visibilitychange", syncPlay);
    return () => {
      abort.abort();
      game?.dispose();
      controls.current = null;
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlay);
      v.pause();
    };
  }, [entered]);

  const returnToRoom = useCallback(() => {
    if (document.fullscreenElement === stage.current) void document.exitFullscreen().catch(() => {});
    if (controls.current) controls.current.leave();
    else setView("room");
    canvas.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (view !== "room") back.current?.focus({ preventScroll: true });
  }, [view]);
  const walk = (target: Exhibit) => {
    if (controls.current) {
      controls.current.walkTo(target);
      canvas.current?.focus({ preventScroll: true });
    } else if (state === "simple") setView(target);
  };
  function toggleVideo() {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      pausedByVisitor.current = false;
      void v.play().catch(() => {});
    } else {
      pausedByVisitor.current = true;
      v.pause();
    }
  }
  function muteVideo() {
    const v = video.current;
    if (v) v.muted = !v.muted;
  }
  const activeTV = view === "tv" && video.current;
  const showWindow = () => {
    if (controls.current) controls.current.lookAtWindow();
    else setView("window");
  };
  const note = deskNotes[persona];
  return (
    <div className="room-game" id="방체험">
      <div className="room-personas" role="group" aria-label="플레이할 캐릭터">
        {personas.map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={!interactive}
            aria-pressed={persona === p.id}
            onClick={() => setPersona(p.id)}
          >
            <img src={p.image} alt="" width="52" height="58" loading="lazy" />
            <span>
              <strong>{p.animal}</strong>
              <small>{p.role}</small>
            </span>
          </button>
        ))}
      </div>
      <div
        ref={stage}
        className="room-stage"
        data-state={state}
        data-view={view}
        data-season={season}
        data-persona={persona}
        onKeyDown={(e) => {
          if (view !== "room" && e.key === "Escape") {
            e.preventDefault();
            returnToRoom();
            return;
          }
          if (view !== "tv" || e.altKey || e.metaKey || e.ctrlKey || !video.current) return;
          const v = video.current;
          if (e.code === "KeyK") {
            e.preventDefault();
            toggleVideo();
          }
          if (e.code === "KeyM") {
            e.preventDefault();
            muteVideo();
          }
          if ((e.code === "KeyJ" || e.code === "KeyL") && Number.isFinite(v.duration)) {
            e.preventDefault();
            v.currentTime = Math.min(v.duration, Math.max(0, v.currentTime + (e.code === "KeyJ" ? -10 : 10)));
          }
        }}
      >
        <img
          className="room-poster"
          src={
            persona === "Panda" ? "/room/room-preview.webp" : "/room/room-" + persona.toLowerCase() + ".webp"
          }
          alt="창호 창, 세이지색 소파, 꽃병과 액자가 있는 선반, TV를 놓은 한국식 방의 3D 모형"
          width="1120"
          height="800"
          loading="lazy"
        />
        {entered && (
          <canvas
            ref={canvas}
            className="room-canvas"
            tabIndex={0}
            aria-label="작업실 3D 체험. 방향키 또는 WASD로 이동하고 E로 상호작용합니다. 아래 바로가기로도 체험할 수 있습니다."
          />
        )}
        <video
          className="room-video"
          ref={video}
          playsInline
          loop
          preload="none"
          aria-label="VitAlGuard 팀 시연 영상"
          onError={() => setMediaError(true)}
        />
        {(state === "preview" || state === "loading") && (
          <button type="button" className="room-enter" disabled={!interactive || entered} onClick={enter}>
            {state === "loading" ? "방을 여는 중…" : "방에 들어가기"} <span aria-hidden="true">›</span>
          </button>
        )}
        {view !== "room" && (
          <button ref={back} type="button" className="room-back" onClick={returnToRoom}>
            ‹ 방으로
          </button>
        )}
        {view === "photos" && state === "simple" && (
          <img
            className="room-window-still"
            src="/room/shelf-front.webp"
            alt="액자, 꽃병과 나무 선반을 정면에서 본 모습"
          />
        )}
        {view === "window" && state === "simple" && (
          <img
            className="room-window-still"
            src={"/room/window-" + season.toLowerCase() + ".webp"}
            alt={weather.scene}
          />
        )}
        {view === "switch" && (
          <section className="room-season-panel" aria-label="계절 전등 스위치">
            <h3>계절 스위치</h3>
            <div className="room-season-options">
              {seasons.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  aria-pressed={season === s.id}
                  onClick={() => setSeason(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p>{weather.scene}</p>
            <button type="button" className="room-panel-action" onClick={showWindow}>
              창밖 보기 ›
            </button>
          </section>
        )}
        {view === "window" && (
          <div className="room-window-caption">
            <strong>{weather.label}</strong>
            <span>{weather.scene}</span>
          </div>
        )}
        {(view === "desk" || view === "notebook") && (
          <section className="room-note-panel" aria-label={view === "desk" ? "개발 노트" : "시장조사 노트"}>
            <h3>{view === "desk" ? note.title : "발주기관과 시공사의 구매 방식"}</h3>
            <p>
              {view === "desk"
                ? note.text
                : "안전 솔루션 6개사의 공개 기능을 비교하고 기관 회신을 검토했습니다. 발주기관에는 검증 서비스의 연간 구독을, 시공사에는 현장별 장비 임대와 관제 월 요금을 제안했습니다."}
            </p>
            <a
              className="room-panel-action"
              href={view === "desk" ? note.href : "#AI기획"}
              onClick={(e) => {
                const dest = document.getElementById(decodeURIComponent(e.currentTarget.hash.slice(1)));
                if (dest instanceof HTMLDetailsElement) dest.open = true;
                returnToRoom();
              }}
            >
              포트폴리오에서 읽기 ↗
            </a>
          </section>
        )}
        {view === "photos" && (
          <>
            <div className="room-veil" aria-hidden="true" />
            <RoomGallery />
          </>
        )}
        {activeTV && (
          <>
            <span className="room-tv-title">VitAlGuard 시연 영상</span>
            <RoomPlayer media={activeTV} stage={stage} onToggle={toggleVideo} onMute={muteVideo} />
          </>
        )}
        {view === "tv" && mediaError && (
          <a className="room-media-fallback" href={film.youtube} target="_blank" rel="noopener noreferrer">
            YouTube에서 시청하기 ↗
          </a>
        )}
        {view === "room" && near && state === "ready" && (
          <button className="room-interact" type="button" onClick={() => controls.current?.interact()}>
            <kbd>E</kbd> {exhibitNames[near]} 살펴보기
          </button>
        )}
      </div>
      {view === "room" && (
        <div className="room-instructions">
          <p>
            {state === "simple" ? (
              "아래에서 살펴볼 물건을 선택하세요."
            ) : (
              <>
                바닥을 누르거나 <kbd>WASD</kbd> · <kbd>방향키</kbd>로 이동합니다. 액자 앞에서 <kbd>E</kbd>를
                눌러 보세요.
              </>
            )}
          </p>
          {entered && state !== "loading" && view === "room" && (
            <div className="room-shortcuts" role="group" aria-label="방 안에서 이동할 곳">
              {(Object.keys(exhibitNames) as Exhibit[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => walk(t)}
                  aria-label={exhibitNames[t] + "로 이동"}
                >
                  {exhibitNames[t]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <noscript>
        <p>
          <a href={film.youtube}>VitAlGuard 시연 영상 보기</a> · <a href="#화면">장치 사진 보기</a>
        </p>
      </noscript>
    </div>
  );
}
