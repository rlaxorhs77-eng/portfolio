"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icon";

const links = [
  ["about", "자기소개"],
  ["project", "프로젝트 소개"],
  ["work", "제가 맡은 일"],
  ["engineering", "개발 기록"],
] as const;

export function Header() {
  const [current, setCurrent] = useState("about");
  useEffect(() => {
    let observer: IntersectionObserver;
    function connect() {
      observer?.disconnect();
      const offset = Math.min(150, Math.floor(innerHeight * 0.27));
      observer = new IntersectionObserver(
        (entries) => {
          for (const item of entries) if (item.isIntersecting) setCurrent(item.target.id);
        },
        { rootMargin: `-${offset}px 0px -${innerHeight - offset - 1}px 0px` },
      );
      for (const [id] of links) {
        const region = document.getElementById(id);
        if (region) observer.observe(region);
      }
    }
    const bottom = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.95) setCurrent("engineering");
        else if (
          document.getElementById("engineering")!.getBoundingClientRect().top > 150 &&
          document.getElementById("work")!.getBoundingClientRect().top <= 150
        )
          setCurrent("work");
      },
      { threshold: 0.95 },
    );
    bottom.observe(document.getElementById("contact")!);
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
        <a className="brand" href="#about">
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
