import type { RefObject } from "react";
import { useEffect, useState } from "react";

type Glyph = "play" | "pause" | "back" | "next" | "muted" | "sound" | "full";
// Material Symbols Rounded: the arrow and the numerals form one font-independent outline.
const seekPaths = {
  back: "M360-500h-30q-13 0-21.5-8.5T300-530q0-13 8.5-21.5T330-560h60q13 0 21.5 8.5T420-530v180q0 13-8.5 21.5T390-320q-13 0-21.5-8.5T360-350v-150Zm140 180q-17 0-28.5-11.5T460-360v-160q0-17 11.5-28.5T500-560h80q17 0 28.5 11.5T620-520v160q0 17-11.5 28.5T580-320h-80Zm20-60h40v-120h-40v120ZM480-80q-75 0-140.5-28.5t-114-77q-48.5-48.5-77-114T120-440q0-17 11.5-28.5T160-480q17 0 28.5 11.5T200-440q0 117 81.5 198.5T480-160q117 0 198.5-81.5T760-440q0-117-81.5-198.5T480-720h-6l34 34q12 12 11.5 28T508-630q-12 12-28.5 12.5T451-629L348-732q-12-12-12-28t12-28l103-103q12-12 28.5-11.5T508-890q11 12 11.5 28T508-834l-34 34h6q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-440q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-80Z",
  next: "M480-80q-75 0-140.5-28.5t-114-77q-48.5-48.5-77-114T120-440q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-800h6l-34-34q-12-12-11.5-28t11.5-28q12-12 28.5-12.5T509-891l103 103q12 12 12 28t-12 28L509-629q-12 12-28.5 11.5T452-630q-11-12-11.5-28t11.5-28l34-34h-6q-117 0-198.5 81.5T200-440q0 117 81.5 198.5T480-160q117 0 198.5-81.5T760-440q0-17 11.5-28.5T800-480q17 0 28.5 11.5T840-440q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-80ZM360-500h-30q-13 0-21.5-8.5T300-530q0-13 8.5-21.5T330-560h60q13 0 21.5 8.5T420-530v180q0 13-8.5 21.5T390-320q-13 0-21.5-8.5T360-350v-150Zm140 180q-17 0-28.5-11.5T460-360v-160q0-17 11.5-28.5T500-560h80q17 0 28.5 11.5T620-520v160q0 17-11.5 28.5T580-320h-80Zm20-60h40v-120h-40v120Z",
} as const;

function Glyph({ name }: { name: Glyph }) {
  if (name === "back" || name === "next") {
    return (
      <svg viewBox="0 -960 960 960" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d={seekPaths[name]} />
      </svg>
    );
  }
  const paths: Record<Exclude<Glyph, "back" | "next">, React.ReactNode> = {
    play: <path d="M7 4.5 21 12 7 19.5Z" fill="currentColor" stroke="none" />,
    pause: (
      <>
        <path d="M8 5v14m8-14v14" strokeWidth="4" />
      </>
    ),
    muted: (
      <>
        <path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5" />
      </>
    ),
    sound: (
      <>
        <path d="M3 9h4l5-4v14l-5-4H3Zm13-1c2.4 2.1 2.4 5.9 0 8m3-11c4 3.6 4 10.4 0 14" />
      </>
    ),
    full: <path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds) % 60).padStart(2, "0");
}
export function RoomPlayer({
  media,
  stage,
  onToggle,
  onMute,
}: {
  media: HTMLVideoElement;
  stage: RefObject<HTMLDivElement | null>;
  onToggle: () => void;
  onMute: () => void;
}) {
  const [current, setCurrent] = useState(media.currentTime);
  const [duration, setDuration] = useState(Number.isFinite(media.duration) ? media.duration : 0);
  const [paused, setPaused] = useState(media.paused);
  const [muted, setMuted] = useState(media.muted);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const sync = () => {
      setCurrent(media.currentTime);
      setDuration(Number.isFinite(media.duration) ? media.duration : 0);
      setPaused(media.paused);
      setMuted(media.muted);
    };
    const fs = () => setFull(Boolean(document.fullscreenElement));
    const names = [
      "timeupdate",
      "loadedmetadata",
      "seeked",
      "play",
      "pause",
      "volumechange",
      "durationchange",
    ];
    names.forEach((n) => media.addEventListener(n, sync));
    document.addEventListener("fullscreenchange", fs);
    sync();
    fs();
    return () => {
      names.forEach((n) => media.removeEventListener(n, sync));
      document.removeEventListener("fullscreenchange", fs);
    };
  }, [media]);
  function seek(t: number) {
    if (Number.isFinite(media.duration)) media.currentTime = Math.max(0, Math.min(media.duration, t));
  }
  const canFull = Boolean(stage.current?.requestFullscreen && document.fullscreenEnabled);
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.current?.requestFullscreen();
    } catch {
      /* Browser can decline fullscreen. */
    }
  }
  return (
    <div className="room-remote" aria-label="TV 재생 조작">
      <div className="room-scrub">
        <label htmlFor="room-seek">재생 위치</label>
        <input
          id="room-seek"
          aria-label="영상 재생 위치"
          type="range"
          min="0"
          max={duration || 1}
          step=".1"
          value={Math.min(current, duration || 1)}
          disabled={!duration}
          onChange={(e) => seek(Number(e.target.value))}
          aria-valuetext={time(current) + " / " + time(duration)}
        />
        <span>
          {time(current)} / {time(duration)}
        </span>
      </div>
      <div className="room-remote-buttons">
        <button
          type="button"
          aria-label={paused ? "재생" : "일시정지"}
          title={paused ? "재생" : "일시정지"}
          onClick={onToggle}
        >
          <Glyph name={paused ? "play" : "pause"} />
        </button>
        <button
          type="button"
          aria-label="10초 뒤로"
          title="10초 뒤로"
          disabled={!duration}
          onClick={() => seek(media.currentTime - 10)}
        >
          <Glyph name="back" />
        </button>
        <button
          type="button"
          aria-label="10초 앞으로"
          title="10초 앞으로"
          disabled={!duration}
          onClick={() => seek(media.currentTime + 10)}
        >
          <Glyph name="next" />
        </button>
        <button
          type="button"
          aria-label={muted ? "소리 켜기" : "음소거"}
          title={muted ? "소리 켜기" : "음소거"}
          onClick={onMute}
        >
          <Glyph name={muted ? "muted" : "sound"} />
        </button>
        {canFull && (
          <button
            type="button"
            aria-label={full ? "전체화면 종료" : "전체화면"}
            title={full ? "전체화면 종료" : "전체화면"}
            onClick={fullscreen}
          >
            <Glyph name="full" />
          </button>
        )}
      </div>
    </div>
  );
}
