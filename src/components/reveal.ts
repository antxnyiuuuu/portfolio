import type { CSSProperties } from "react";

export function revealAt(delayMs: number) {
  return {
    "data-reveal": "",
    style: { "--reveal-delay": `${delayMs}ms` } as CSSProperties,
  };
}
