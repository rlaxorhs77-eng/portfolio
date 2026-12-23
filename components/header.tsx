"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";

const links = [
  ["project", "프로젝트 소개"],
  ["work", "제가 맡은 일"],
  ["engineering", "개발 기록"],
  ["about", "자기소개"],
] as const;

export function Header() {
  const [current, setCurrent] = useState("intro");
  useEffect(() => {
    let observer: IntersectionObserver;
    const sections = ["intro", ...links.map(([id]) => id)].map((id) => document.getElementById(id)!);
    const footer = document.getElementById("contact")!;
    function update() {
      const top = Math.min(150, Math.floor(innerHeight * 0.27));
      const last = footer.getBoundingClientRect().bottom <= innerHeight + 2;
      const visible = sections.filter((node) => node.getBoundingClientRect().top <= top).at(-1);
      setCurrent(last ? "about" : (visible?.id ?? "intro"));
    }
    function connect() {
      observer?.disconnect();
      const top = Math.min(150, Math.floor(innerHeight * 0.27));
      observer = new IntersectionObserver(update, {
        rootMargin: `-${top}px 0px -${innerHeight - top - 1}px 0px`,
      });
      sections.forEach((node) => observer.observe(node));
      update();
    }
    const bottom = new IntersectionObserver(update, { threshold: [0, 0.99, 1] });
    bottom.observe(footer);
    connect();
    window.addEventListener("resize", connect);
    return () => {
      observer.disconnect();
      bottom.disconnect();
      window.removeEventListener("resize", connect);
    };
  }, []);
  return (
    <header>
      <div className="wrap head-row">
        <a className="brand" href="#intro">
          <b aria-hidden="true">tg.</b>김태곤<span>포트폴리오</span>
        </a>
        <nav aria-label="페이지 목차">
          {links.map(([id, name]) => (
            <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}>
              {id === "project" ? (
                <>
                  프로젝트<span> 소개</span>
                </>
              ) : (
                name
              )}
            </a>
          ))}
        </nav>
        <a className="contact" href="#contact">
          <Icon name="mail" />
          연락하기
        </a>
      </div>
    </header>
  );
}
