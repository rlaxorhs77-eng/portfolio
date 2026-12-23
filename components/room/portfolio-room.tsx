"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomControls } from "./room-game";
import type { Exhibit, RoomView } from "./room-content";
import { pages, pageButtons } from "./room-laptop";
import { RoomGuide, recordVisit, tourStops, type GuideState } from "./room-guide";
import { clockInterval, handAngles, type HandAngles } from "./room-clock";
import { PreviewClock } from "./room-preview-clock";
import { RoomStick } from "./room-stick";
import { personas, seasons, exhibitNames, type Persona, type Season } from "./room-content";
import { RoomSkills, RoomAward } from "./room-shelf";
import { RoomGallery } from "./room-gallery";
import { RoomPlayer } from "./room-player";
import { video as film } from "@/content/media";

type State = "preview" | "loading" | "ready" | "flat" | "error";
export function PortfolioRoom() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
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
  const [guide, setGuide] = useState<GuideState>("invite");
  const [clock, setClock] = useState<HandAngles | null>(null);
  const tourTarget = typeof guide === "number" ? tourStops[guide].exhibit : null;
  useEffect(() => {
    controls.current?.guideTo(tourTarget);
  }, [tourTarget]);
  useEffect(() => {
    let lastSample = -Infinity,
      timer = 0;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now(),
        elapsed = now - lastSample;
      if (elapsed < 0 || elapsed >= clockInterval) {
        const angles = handAngles(new Date(now));
        lastSample = now;
        setClock(angles);
        controls.current?.setClock(angles);
      }
      timer = window.setTimeout(refresh, Math.max(1, clockInterval - (now - lastSample)));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [entered]);
  const enterView = useCallback((next: RoomView) => {
    setView(next);
    setGuide((current) => recordVisit(current, next));
  }, []);
  function startGuide() {
    setGuide(0);
    canvas.current?.focus({ preventScroll: true });
  }
  function closeGuide() {
    setGuide("free");
    canvas.current?.focus({ preventScroll: true });
  }
  const [state, setState] = useState<State>("preview");
  const [view, setView] = useState<RoomView>("room");
  const laptopNav = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0),
    [inBed, setInBed] = useState(false);
  useEffect(() => {
    controls.current?.setPage(page);
  }, [page]);
  const [near, setNear] = useState<Exhibit | null>(null);
  const [mediaError, setMediaError] = useState(false);

  useEffect(() => setInteractive(true), []);
  useEffect(() => {
    selected.current.persona = persona;
    controls.current?.setPersona(persona);
  }, [persona]);
  useEffect(() => {
    selected.current.season = season;
    controls.current?.setSeason(season);
  }, [season]);

  const entryKeys = useRef(new Set<string>());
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
    function key(e: KeyboardEvent) {
      if (!["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code) || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target !== document.body && !target.closest(".room-game")) return;
      if (target.closest("input,textarea,[contenteditable=true]") || view !== "room") return;
      const box = stage.current?.getBoundingClientRect();
      if (!box || box.top > innerHeight * 0.72 || box.bottom < innerHeight * 0.28) return;
      if (state === "preview" || state === "loading") {
        e.preventDefault();
        entryKeys.current.add(e.code);
        if (state === "preview") enter();
      } else if ((state === "ready" || state === "flat") && target !== canvas.current) {
        e.preventDefault();
        canvas.current?.focus({ preventScroll: true });
        controls.current?.hold(e.code);
      }
    }
    const up = (e: KeyboardEvent) => {
      entryKeys.current.delete(e.code);
    };
    const reset = () => entryKeys.current.clear();
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", reset);
    };
  }, [state, entered, view]);
  useEffect(() => {
    if (!entered || !canvas.current || !video.current) return;
    const el = canvas.current,
      v = video.current;
    const abort = new AbortController();
    let game: RoomControls | null = null;
    void import("./room-game")
      .then((m) =>
        m.createGame(el, v, abort.signal, enterView, setNear, setInBed, ([a, b, c]) => {
          const nav = laptopNav.current;
          if (!nav) return;
          const w = el.clientWidth,
            h = el.clientHeight;
          nav.style.transform =
            "matrix(" +
            [
              ((b[0] - a[0]) * w) / 568,
              ((b[1] - a[1]) * h) / 568,
              ((c[0] - a[0]) * w) / 296,
              ((c[1] - a[1]) * h) / 296,
              a[0] * w,
              a[1] * h,
            ].join(",") +
            ")";
        }),
      )
      .then((result) => {
        if (abort.signal.aborted) {
          result.dispose();
          return;
        }
        game = result;
        controls.current = result;
        result.setClock(handAngles(new Date()));
        result.setPersona(selected.current.persona);
        result.setSeason(selected.current.season);
        setState(result.flat ? "flat" : "ready");
        el.focus({ preventScroll: true });
        entryKeys.current.forEach((code) => result.hold(code));
        entryKeys.current.clear();
      })
      .catch(() => {
        if (!abort.signal.aborted) setState("error");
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
  function choosePersona(p: Persona) {
    setPersona(p);
    if (!entered) enter();
    else if (view === "room") canvas.current?.focus({ preventScroll: true });
  }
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
  const playing = state === "ready" || state === "flat";
  return (
    <div className="room-game" id="방체험">
      <div className="room-personas" role="group" aria-label="플레이할 캐릭터">
        {personas.map((p) => (
          <button
            key={p.id}
            type="button"
            disabled={!interactive}
            aria-pressed={persona === p.id}
            onClick={() => choosePersona(p.id)}
          >
            <img src={p.image} alt="" width="52" height="58" loading="lazy" />
            <span>
              <strong>{p.animal}</strong>
              <small>{p.role}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="room-play">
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
            if (view === "desk" && !e.altKey && !e.ctrlKey && !e.metaKey) {
              if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
                e.preventDefault();
                setPage((n) =>
                  e.key === "Home"
                    ? 0
                    : e.key === "ArrowLeft"
                      ? Math.max(0, n - 1)
                      : Math.min(pages.length - 1, n + 1),
                );
              }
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
              v.currentTime = Math.min(
                v.duration,
                Math.max(0, v.currentTime + (e.code === "KeyJ" ? -10 : 10)),
              );
            }
          }}
        >
          <img
            className="room-poster"
            src={
              persona === "Panda"
                ? "/room/room-preview.webp"
                : "/room/room-" + persona.toLowerCase() + ".webp"
            }
            alt="창호 창, 세이지색 소파, 액자와 트로피가 있는 선반, TV를 놓은 한국식 방의 3D 모형"
            width="1120"
            height="800"
            loading="lazy"
          />
          {(state === "preview" || state === "loading") && <PreviewClock angles={clock} />}
          {entered && (
            <div
              ref={canvas}
              className="room-canvas"
              tabIndex={0}
              role="application"
              aria-label="작업실. W는 오른쪽 위, A는 왼쪽 위, S는 왼쪽 아래, D는 오른쪽 아래로 걷습니다. F로 살펴봅니다. 마우스 휠로 확대하거나 축소합니다."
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
          {(view === "photos" || view === "skills" || view === "trophy") && state === "flat" && (
            <img
              className="room-window-still"
              src="/room/shelf-front.webp"
              alt="두 액자와 금빛 트로피를 놓은 나무 선반"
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
                    onClick={() => {
                      setSeason(s.id);
                      returnToRoom();
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </section>
          )}
          {view === "desk" && (
            <div ref={laptopNav} className="room-laptop-nav" role="group" aria-label="노트북 화면">
              <div className="room-reader-text" aria-live="polite">
                <h3>{pages[page].title}</h3>
                <p>{pages[page].lines.join(" ")}</p>
              </div>
              {pageButtons.map((b, i) => (
                <button
                  key={b.label}
                  type="button"
                  aria-label={b.label}
                  disabled={i === 1 ? page === pages.length - 1 : page === 0}
                  style={{ left: b.x, width: b.width }}
                  onClick={() =>
                    setPage((n) =>
                      i === 0 ? Math.max(0, n - 1) : i === 1 ? Math.min(pages.length - 1, n + 1) : 0,
                    )
                  }
                >
                  {b.label}
                </button>
              ))}
            </div>
          )}
          {view === "notebook" && (
            <>
              <div className="room-veil notebook-veil" aria-hidden="true" />
              <section className="room-note-panel planning-paper" aria-label="시장조사 노트">
                <h3>발주기관과 시공사의 구매 방식</h3>
                <p>
                  안전 솔루션 6개사의 공개 기능과 기관 회신을 검토해
                  <br className="planning-break" /> 구매자별 과금 방식을 제안했습니다.
                </p>
                <dl className="planning-offers">
                  <div>
                    <dt>발주기관</dt>
                    <dd>
                      검증 서비스
                      <br />
                      <strong>연간 구독</strong>
                    </dd>
                  </div>
                  <div>
                    <dt>시공사</dt>
                    <dd>
                      현장별 장비 임대
                      <br />
                      <strong>관제 월 요금</strong>
                    </dd>
                  </div>
                </dl>
                <a className="room-panel-action" href="#AI기획" onClick={returnToRoom}>
                  사업 기획 사례 보기 ↗
                </a>
              </section>
            </>
          )}
          {(view === "skills" || view === "trophy") && (
            <>
              <div className="room-veil" aria-hidden="true" />
              {view === "skills" ? <RoomSkills /> : <RoomAward />}
            </>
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
          {playing && view === "room" && !inBed && tourTarget && near !== tourTarget && (
            <span className="room-tour-marker" aria-hidden="true">
              {Number(guide) + 1}
            </span>
          )}
          {view === "room" && near && playing && (
            <button
              className="room-interact"
              type="button"
              data-exhibit={near}
              aria-label={
                near === "bed"
                  ? inBed
                    ? "일어나기"
                    : "침대에 눕기"
                  : near === "sofa"
                    ? "앉아서 TV 보기"
                    : exhibitNames[near] + " 살펴보기"
              }
              onClick={() => {
                controls.current?.interact();
                canvas.current?.focus({ preventScroll: true });
              }}
            >
              <kbd>F</kbd>{" "}
              {near === "bed" ? (inBed ? "일어나기" : "눕기") : near === "sofa" ? "앉기" : exhibitNames[near]}
            </button>
          )}
          {view === "room" && playing && !inBed && (
            <RoomStick move={(x, y) => controls.current?.setStick(x, y)} />
          )}
          {state === "error" && (
            <div role="alert" className="room-note-panel">
              <p>작업실을 불러오지 못했습니다.</p>
              <button
                type="button"
                className="room-panel-action"
                onClick={() => {
                  setEntered(false);
                  setState("preview");
                }}
              >
                다시 열기
              </button>
            </div>
          )}
        </div>
        {playing && view === "room" && !inBed && (
          <RoomGuide state={guide} start={startGuide} close={closeGuide} />
        )}
      </div>
      {view === "room" && (
        <div className="room-instructions">
          <p className="room-key-guide">
            <kbd>W</kbd> ↗ <kbd>A</kbd> ↖ <kbd>S</kbd> ↙ <kbd>D</kbd> ↘ · <kbd>F</kbd> 살펴보기 · 휠로
            확대·축소
          </p>
          <p className="room-touch-guide">스틱을 밀어 걷고, 물건 앞에서 살펴보세요.</p>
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
