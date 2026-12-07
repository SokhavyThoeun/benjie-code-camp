"use client";

import type { CSSProperties } from "react";
import { useSnow } from "./SnowProvider";

interface FlakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  opacity: number;
  isGlyph: boolean;
  color: string;
}

// Deterministic specs so SSR and client hydration match cleanly.
const SNOWFLAKES: FlakeSpec[] = Array.from({ length: 34 }, (_, i) => {
  const leftPct = Number((((i * 29 + 7) % 98) + 1).toFixed(1));
  const sizePx = i % 3 === 0 ? 15 : i % 2 === 0 ? 11 : 7;
  const durationSec = 9 + ((i * 7) % 10);
  const delaySec = -((i * 1.7) % 14);
  const driftPx = ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 5) % 24)));
  const opacity = Number((0.45 + ((i * 3) % 5) * 0.1).toFixed(2));
  const isGlyph = i % 2 === 0;
  const palette = ["#3B82F6", "#60A5FA", "#3A10E5", "#0EA5E9"];
  const color = palette[i % palette.length];
  return {
    id: i,
    leftPct,
    sizePx,
    durationSec,
    delaySec,
    driftPx,
    opacity,
    isGlyph,
    color,
  };
});

export function SnowfallOverlay() {
  const { snowEnabled } = useSnow();

  if (!snowEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => {
        const style = {
          left: `${flake.leftPct}%`,
          animationDuration: `${flake.durationSec}s`,
          animationDelay: `${flake.delaySec}s`,
          opacity: flake.opacity,
          color: flake.color,
          "--snow-drift": `${flake.driftPx}px`,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            style={style}
            className="snowflake-particle"
          >
            {flake.isGlyph ? (
              <span
                style={{
                  fontSize: `${flake.sizePx}px`,
                  textShadow: "0 1px 2px rgba(255,255,255,0.9)",
                }}
              >
                ❄
              </span>
            ) : (
              <span
                className="block rounded-full border border-white/80"
                style={{
                  width: `${flake.sizePx}px`,
                  height: `${flake.sizePx}px`,
                  backgroundColor: flake.color,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
