import type { CSSProperties } from "react";

type SymbolName = "arrow-right" | "arrow-up-right" | "mail" | "brand-github" | "trophy" | "chevron-down";
export function Icon({ name, mod = "" }: { name: SymbolName; mod?: string }) {
  return (
    <span
      className={`icon ${mod}`}
      style={{ "--icon": `url(/icons/${name}.svg)` } as CSSProperties}
      aria-hidden="true"
    />
  );
}
