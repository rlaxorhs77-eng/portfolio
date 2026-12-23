import type { CSSProperties } from "react";

// Tabler (MIT) and Simple Icons (CC0); original paths are vendored in public.
const paths = {
  mail: "/img/icons/mail.svg", github: "/img/icons/brand-github.svg",
  arrow: "/img/icons/arrow-right.svg", external: "/img/icons/arrow-up-right.svg",
  chevron: "/img/icons/chevron-down.svg", school: "/img/icons/school.svg",
  briefcase: "/img/icons/briefcase.svg", trophy: "/img/icons/trophy.svg",
  microphone: "/img/icons/microphone.svg", database: "/img/icons/database.svg",
  cpu: "/img/icons/cpu.svg", tablet: "/img/icons/device-tablet.svg",
  activity: "/img/icons/activity.svg", check: "/img/icons/check.svg",
  link: "/img/icons/external-link.svg", youtube: "/img/icons/youtube.svg",
  postgresql: "/img/icons/postgresql.svg", python: "/img/icons/python.svg",
  espressif: "/img/icons/espressif.svg", raspberrypi: "/img/icons/raspberrypi.svg",
  onnx: "/img/icons/onnx.svg", kotlin: "/img/icons/kotlin.svg",
  android: "/img/icons/android.svg", swift: "/img/icons/swift.svg",
} as const;

// Original line icons for the database and security work.
const symbols = {
  trigger: <path d="M13 2 4 14h7l-1 8 10-13h-8l1-7Z" />,
  tls: <path d="m12 2 8.5 3.6v5.1c0 5.1-3.7 9.6-8.5 11.2-4.8-1.6-8.5-6.1-8.5-11.2V5.6z M8 11.8l2.7 2.8L16 9.1" />,
  vault: <><rect x="4" y="10" width="16" height="11" rx="2.4" /><path d="M7.3 10V7a4.7 4.7 0 0 1 9.4 0v3M12 14.5V17" /></>,
  usercheck: <><circle cx="9.2" cy="7" r="4" /><path d="M2 20v-1c0-3.3 2.7-5 6.4-5h1.4M13.5 16l2.7 2.8 6-7" /></>,
  api: <path d="m7 6-5.5 6 5.5 6M17 6l5.5 6-5.5 6M14 3l-4 18" />,
};

export type IconName = keyof typeof paths | keyof typeof symbols;
function isSymbol(name: IconName): name is keyof typeof symbols {
  return name in symbols;
}

export function UiIcon({ name, className = "" }: { name: IconName; className?: string }) {
  if (isSymbol(name)) {
    return <svg className={`ui-icon icon-${name} ${className}`} viewBox="0 0 24 24" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      {symbols[name]}
    </svg>;
  }
  return <span className={`ui-icon icon-${name} ${className}`} style={{ "--icon-url": `url("${paths[name]}")` } as CSSProperties} aria-hidden="true" />;
}
