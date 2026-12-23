"use client";

import { Children, createContext, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { roles } from "@/content/project";
import { WorkLanding } from "./work-landing";
import { WorkShelf } from "./work-shelf";

export const DeviceLink = createContext("");

export function WorkShowcase({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [deviceLink, setDeviceLink] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const open = useCallback((index: number, source: HTMLElement | null) => {
    trigger.current = source;
    setSelected(index);
  }, []);

  useEffect(() => {
    // Keep existing bookmarks to individual cases usable.
    function followLink() {
      const route = location.hash.slice(1);
      const isDevice = ["hardware", "aed", "gas-cutaway", "aed-cutaway"].includes(route);
      const index = roles.findIndex((role) => role.id === (isDevice ? "hardware" : route));
      if (index < 0) return;
      const shelf = document.getElementById("cases");
      shelf?.scrollIntoView({ behavior: "instant", block: "start" });
      setDeviceLink(isDevice ? route : "");
      open(index, null);
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, [open]);

  useEffect(() => {
    const panel = dialog.current!;
    if (selected === null) return;
    const source = trigger.current?.getBoundingClientRect();
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    if (!source || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = panel.getBoundingClientRect();
    const dx = source.left + source.width / 2 - box.left - box.width / 2;
    const dy = source.top + source.height / 2 - box.top - box.height / 2;
    const tilt = Math.max(-22, Math.min(22, -dx / 16));
    const entry = panel.animate(
      [
        {
          opacity: 0.2,
          transform: `perspective(1550px) translate3d(${dx * 0.72}px,${dy * 0.72}px,0) rotateY(${tilt}deg) scale(.48)`,
        },
        { opacity: 1, transform: "perspective(1550px) translate3d(0,0,0) rotateY(0deg) scale(1)" },
      ],
      { duration: 440, easing: "cubic-bezier(.19,.82,.22,1)" },
    );
    return () => entry.cancel();
  }, [selected]);

  return (
    <>
      <WorkLanding onOpen={open} />
      <WorkShelf onOpen={open} />
      <dialog
        ref={dialog}
        className="case-panel"
        aria-labelledby={selected === null ? undefined : roles[selected].id + "-title"}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={(event) => {
          if (event.target !== event.currentTarget) return;
          if (!trigger.current && (deviceLink || roles.some((role) => location.hash === "#" + role.id))) {
            history.replaceState(history.state, "", "#cases");
          }
          trigger.current?.focus({ preventScroll: true });
          setDeviceLink("");
          setSelected(null);
        }}
      >
        <div className="case-tools">
          <button
            className="close"
            type="button"
            aria-label="업무 상세 닫기"
            onClick={() => dialog.current?.close()}
          />
        </div>
        <DeviceLink.Provider value={deviceLink}>
          <div className="cases">
            {Children.map(children, (child, index) => (
              <div className="case-page" hidden={index !== selected}>
                {child}
              </div>
            ))}
          </div>
        </DeviceLink.Provider>
      </dialog>
    </>
  );
}
