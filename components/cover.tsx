"use client";

import { useLayoutEffect, useRef } from "react";
import { Award, Demo } from "./gallery";

const projectName = "VitAlGuard";
const clamp = (t: number) => Math.min(1, Math.max(0, t));
function ease(t: number, a: number, b: number) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

function Name() {
  return (
    <div className="cover-word" aria-hidden="true">
      {Array.from(projectName, (c, i) => (
        <span key={i}>{c}</span>
      ))}
    </div>
  );
}

export function Cover() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const track = root.current!;
    const stage = track.querySelector<HTMLElement>("#stage")!;
    const words = [...stage.querySelectorAll<HTMLElement>(".cover-word")];
    const faces = words.map((word) => Array.from(word.children) as HTMLElement[]);
    const compact = matchMedia("(max-aspect-ratio: 4/5), (max-width:720px) and (orientation:portrait)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const text = stage.querySelector<HTMLElement>(".cover-text")!;
    const bio = stage.querySelector<HTMLElement>(".cover-bio")!;
    let width = 0;
    let frame = 0,
      start = 0,
      distance = 1,
      height = 1,
      previousTime = 0,
      last = -1;
    let disposed = false;

    function draw(now: number) {
      frame = 0;
      const target = clamp((window.scrollY - start) / distance);
      if (last === target) return;

      // The browser owns scrolling. A single follower softens discrete wheel
      // input, without queuing steps or limiting how far a gesture can travel.
      const delta = now - previousTime;
      const dt = delta > 0 && delta < 64 ? delta : 1000 / 60;
      previousTime = now;
      const follow = last >= 0 && !reduce.matches && scrollY <= start + distance + height;
      const next = follow ? last + (target - last) * (1 - Math.exp(-dt / 84)) : target;
      const progress = Math.abs(next - target) * distance < 0.5 ? target : next;
      if (progress !== target) update();
      last = progress;

      // Keep the type in its left-aligned position while the portrait drifts
      // past it. Reversing the scroll retraces the same composition.
      const slide = reduce.matches ? Number(progress >= 0.16) : ease(progress, 0, 0.28);
      const shutter = ease(progress, 0, 0.30);
      const drift = reduce.matches ? 0 : height * 0.035 * (0.5 - ease(progress, 0.22, 0.48));
      stage.style.setProperty("--drift", drift + "px");
      const t = clamp((progress - 0.4) / 0.6);
      stage.style.setProperty("--center", String(1 - slide));
      stage.style.setProperty("--shutter", String(1 - shutter));

      // The word travels with the reader, while the opening in the paper
      // reveals the same picture continuously from portrait to landscape.
      const open = ease(t, 0.04, 0.84);
      const climb = ease(t, 0, 0.38);
      const near = compact.matches;
      stage.style.setProperty("--foreground", String(1 - ease(t, near ? 0.4 : 0.24, 0.625)));
      const y = height * (near ? 0.425 : 0.281) * (0.28 * t + 0.72 * ease(t, 0, 0.805));
      stage.style.setProperty("--opening", String(open));
      stage.style.setProperty("--leaving", String(climb));
      stage.style.setProperty("--dim", String(ease(t, 0.2, 0.79)));
      stage.style.setProperty("--reading", String(ease(t, 0.54, 0.88)));
      stage.style.setProperty("--drop", y + "px");
      // Modest variation in the travel of each letter. Reverses exactly on scroll up.
      const wave = reduce.matches ? 0 : Math.min(height * 0.032, width * 0.018, 40) * Math.sin(Math.PI * t);
      for (const letters of faces) {
        for (let i = 0; i < letters.length; i++) {
          const offset = wave * Math.sin((t * 1.8 + i * 0.126) * Math.PI);
          letters[i].style.transform = "translate3d(0," + offset + "px,0)";
        }
      }
      stage.toggleAttribute("data-description", t >= 0.68);
      bio.inert = t >= 0.4;
      text.inert = t < 0.68;
    }
    function measure() {
      if (disposed) return;
      height = stage.offsetHeight;
      start = track.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top);
      distance = Math.max(1, track.offsetHeight - height);
      width = stage.clientWidth;
      const side = parseFloat(getComputedStyle(words[0]).left);
      const scale = (width - side * 2) / words[0].offsetWidth;
      stage.style.setProperty("--letter-fit", String(scale));
      last = -1;
      update();
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function present(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "f" || event.repeat || event.altKey || event.metaKey || event.ctrlKey)
        return;
      if (
        (event.target as Element)?.closest("input,textarea,[contenteditable],dialog") ||
        !document.fullscreenEnabled
      )
        return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else document.documentElement.requestFullscreen().catch(() => {});
    }
    window.addEventListener("keydown", present);
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(words[0]);
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    return () => {
      disposed = true;
      window.removeEventListener("keydown", present);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="intro" className="cover-track" ref={root} aria-labelledby="headline">
      <div id="stage" className="cover-stage">
        <div className="cover-bio">
          <p>IoT 풀스택·DB 및 보안 개발자 <strong>김태곤</strong></p>
          <h1 id="headline">
            <span>필요한 곳이라면 어디든</span>{" "}
            <span>
              <em>직접 발로 뛰는</em> 개발자가 되겠습니다.
            </span>
          </h1>
          <a className="cover-next" href="#project">
            <svg aria-hidden="true" viewBox="0 0 40 62" fill="none">
              <path d="M20 2V58M3 41l17 17 17-17" />
            </svg>
            <span>프로젝트 보기</span>
          </a>
        </div>
        <Name />
        <div className="cover-window">
          <div className="cover-view">
            <img
              width="1536"
              height="1024"
              src="/img/field.webp"
              alt="팀 시연 영상에서 해 질 무렵 공사 현장을 걸어 나오는 작업자"
              fetchPriority="high"
            />
          </div>
          <div className="cover-shade" />
          <Name />
          <svg className="cover-view cover-worker" aria-hidden="true" viewBox="0 0 1536 1024">
            <defs>
              <clipPath id="foreground">
                <path d="M733 329L739 324Q742 298 765 292Q793 290 799 322L803 326L797 331L794 348L795 357L786 371L795 379L810 382L840 399L869 435L877 451L873 468L849 497L826 510L829 538L821 551L823 563L824 596L816 612L816 630L809 668L803 700L808 714L810 733L801 746L769 746L772 773L764 798Q763 841 730 836L713 833L715 815L722 792L729 781L722 760L729 749L723 734L729 722L723 691L718 666L719 647L711 627L718 603L712 586L718 557L710 545L714 522L707 544L692 577L694 601L690 604L686 598L680 611L670 607L666 590L670 569L669 554L677 490L686 454L694 430L703 411L711 402L734 392L744 380L753 377L743 363L737 357Z" />
              </clipPath>
            </defs>
            <image href="/img/field.webp" width="1536" height="1024" clipPath="url(#foreground)" />
          </svg>
          <div className="cover-outline">
            <Name />
          </div>
        </div>
        <div className="cover-text">
          <Award />
          <h2 id="title">
            <span className="sr-only">{projectName} </span>안전관리비 사용처를
            <br />
            현장 기록으로 검증
          </h2>
          <p>
            저희 팀은 서류에 적힌 안전장비가 실제로 쓰였는지
            <br className="wide" /> 장치 기록과 점검 사진으로 확인하는 시스템을 만들었습니다.
          </p>
          <div className="cover-actions">
            <Demo />
            <a href="#work">
              제가 맡은 일
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M12 2V21M4 13l8 8 8-8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <section id="project" aria-labelledby="title" className="cover-landmark" />
    </section>
  );
}
