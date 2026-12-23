"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { answerPortfolio, starterQuestions, type GuideReply } from "@/content/guide";
import { Mascot } from "./mascot";
import { Icon } from "./icon";

type Exchange = { question: string; reply: GuideReply };
export function PortfolioGuide() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Exchange[]>([]);
  const [draft, setDraft] = useState("");
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const last = messages.at(-1)?.reply;

  function resetConversation() {
    setMessages([]);
    setDraft("");
  }
  function dismiss() {
    resetConversation();
    setOpen(false);
  }
  function close() {
    dismiss();
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (!open) return;
    if (matchMedia("(pointer:fine)").matches) input.current?.focus({ preventScroll: true });
    else panel.current?.focus({ preventScroll: true });
    const away = (event: PointerEvent) => {
      if (!panel.current?.contains(event.target as Node) && !launcher.current?.contains(event.target as Node))
        dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  useEffect(() => {
    const box = log.current;
    if (!box || !open) return;
    const newest = box.lastElementChild as HTMLElement | null;
    box.scrollTop = newest?.offsetTop ?? 0;
  }, [open, messages]);
  function ask(text: string) {
    const question = text.trim();
    if (!question) return;
    setMessages((history) => [
      ...history.slice(-29),
      { question, reply: answerPortfolio(question, history.at(-1)?.reply.topic) },
    ]);
    setDraft("");
    if (matchMedia("(pointer:fine)").matches) input.current?.focus({ preventScroll: true });
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    ask(draft);
  }
  return (
    <div className="portfolio-guide">
      <button
        className="guide-launch"
        aria-label="포트폴리오에 대해 질문하기"
        aria-describedby="guide-greeting"
        aria-expanded={open}
        aria-controls="guide"
        type="button"
        ref={launcher}
        onClick={() => setOpen(true)}
        hidden={open}
      >
        <Mascot />
        <svg className="guide-bubble" viewBox="0 0 52 52" aria-hidden="true" fill="currentColor" stroke="white">
          <path
            d="M8.5 40.7A23.5 23.5 0 1 1 19 47.45L5.5 50.5Z"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M16 18h20M16 25h20M16 32h20" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </button>
      <div id="guide-greeting" role="tooltip">
        <strong>저는 포트폴리오 도우미에요!</strong>{" "}
        편하게 포트폴리오를 둘러보실 수 있도록 도와드릴게요!
      </div>
      {open && (
        <aside id="guide" aria-label="포트폴리오 도우미" ref={panel} tabIndex={-1}>
          <div className="guide-head">
            <Mascot />
            <div>
              <h2>포트폴리오 도우미</h2>
              <p>제작자 : 김태곤 · VitAlGuard</p>
            </div>
            {messages.length > 0 && (
              <button className="restart" type="button" onClick={resetConversation}>
                처음으로
              </button>
            )}
            <button className="close" type="button" onClick={close} aria-label="도우미 닫기" />
          </div>
          <div className="guide-log" role="log" aria-live="polite" ref={log}>
            <div className="guide-intro">
              <p className="answer">
                김태곤 님의 포트폴리오에서 어떤 점이 궁금하신가요? 공개된 자료에서 답과 관련 사례를 바로
                찾아드릴게요.
              </p>
              {!messages.length && (
                <div className="guide-suggestions">
                  {starterQuestions.map((q) => (
                    <button type="button" key={q} onClick={() => ask(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {messages.map(({ question, reply }, i) => {
              const link = reply.link;
              return (
                <div className="exchange" key={i + "-" + question}>
                  <p className="question">{question}</p>
                  <div className="answer">
                    {reply.message}
                    {link && (
                      <a
                        href={link.url}
                        onClick={() => {
                          if (link.url.startsWith("#")) dismiss();
                        }}
                        target={
                          link.url.startsWith("#") || link.url.startsWith("mailto:") ? undefined : "_blank"
                        }
                        rel="noreferrer"
                      >
                        {link.label}
                        <Icon name="arrow-up-right" />
                      </a>
                    )}
                  </div>
                  {reply === last && (
                    <div className="guide-suggestions">
                      {(reply.prompts ?? ["어떤 일을 맡았나요?", "연락처 알려주세요"])
                        .filter((p) => p !== question)
                        .map((q) => (
                          <button type="button" key={q} onClick={() => ask(q)}>
                            {q}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <form onSubmit={submit} className="guide-form">
            <input
              ref={input}
              type="text"
              maxLength={280}
              autoComplete="off"
              value={draft}
              aria-label="포트폴리오 질문"
              placeholder="궁금한 점을 입력하세요"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.nativeEvent.isComposing) e.preventDefault();
              }}
            />
            <button aria-label="질문 전송" type="submit" disabled={!draft.trim()}>
              <Icon name="arrow-right" mod="up" />
            </button>
          </form>
        </aside>
      )}
    </div>
  );
}
