"use client";
import type { Exhibit } from "./room-content";
import route from "./room-tour.json";

export const tourStops = route as { exhibit: Exhibit; section: string; chapter: string; line: string }[];
export type GuideState = "invite" | "free" | "complete" | number;
export function recordVisit(current: GuideState, view: string): GuideState {
  if (typeof current !== "number" || tourStops[current]?.exhibit !== view) return current;
  return current + 1 === tourStops.length ? "complete" : current + 1;
}
export function RoomGuide({
  state,
  start,
  close,
}: {
  state: GuideState;
  start: () => void;
  close: () => void;
}) {
  if (state === "free")
    return (
      <button className="tour-reopen" type="button" onClick={start}>
        작업실 안내 다시 보기
      </button>
    );
  const stop = typeof state === "number" ? tourStops[state] : null;
  return (
    <aside className="room-guide" aria-label="작업실 둘러보기" data-tour-step={stop?.exhibit ?? state}>
      <img className="tour-portrait" src="/room/panda.webp" width="58" height="62" alt="" />
      <div className="tour-dialogue" aria-live="polite" aria-atomic="true">
        <div className="tour-byline">
          <strong>래서판다</strong>
          {stop && (
            <span>
              {Number(state) + 1} / {tourStops.length} · {stop.chapter}
            </span>
          )}
        </div>
        <p>
          {stop
            ? stop.line
            : state === "invite"
              ? "어서 오세요! 탁자 위 노트부터 TV까지, 작업실에 담긴 네 가지 이야기를 같이 둘러볼까요?"
              : "여기가 마지막이에요. 마음에 든 물건은 언제든 다시 열어 보세요."}
        </p>
      </div>
      <div className="tour-actions">
        {!stop && (
          <button className="tour-primary" type="button" onClick={start}>
            {state === "invite" ? "안내 시작" : "다시 둘러보기"}
          </button>
        )}
        <button type="button" onClick={close}>
          {state === "invite" ? "자유롭게 보기" : stop ? "안내 종료" : "마치기"}
        </button>
      </div>
    </aside>
  );
}
