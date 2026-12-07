"use client";

import type { CSSProperties } from "react";
import { useSnow } from "./SnowProvider";

interface FlakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftRight: boolean;
  opacity: number;
  isGlyph: boolean;
  color: string;
}

// Deterministic specs so SSR and client hydration match cleanly.
const SNOWFLAKES: FlakeSpec[] = Array.from({ length: 38 }, (_, i) => {
  const leftPct = Number((((i * 29 + 5) % 96) + 2).toFixed(1));
  const sizePx = i % 3 === 0 ? 16 : i % 2 === 0 ? 12 : 8;
  const durationSec = 8 + ((i * 7) % 9);
  const delaySec = -((i * 1.6) % 14);
  const driftRight = i % 2 === 0;
  const opacity = Number((0.55 + ((i * 3) % 4) * 0.1).toFixed(2));
  const isGlyph = i % 2 === 0;
  const palette = ["#2563EB", "#38BDF8", "#3A10E5", "#0284C7"];
  const color = palette[i % palette.length];
  return {
    id: i,
    leftPct,
    sizePx,
    durationSec,
    delaySec,
    driftRight,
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
        const style: CSSProperties = {
          left: `${flake.leftPct}%`,
          animationDuration: `${flake.durationSec}s`,
          animationDelay: `${flake.delaySec}s`,
          opacity: flake.opacity,
          color: flake.color,
        };

        return (
          <span
            key={flake.id}
            style={style}
            className={`snowflake-particle ${
              flake.driftRight ? "snowflake-drift-right" : "snowflake-drift-left"
            }`}
          >
            {flake.isGlyph ? (
              <span
                style={{
                  fontSize: `${flake.sizePx}px`,
                  lineHeight: 1,
                  textShadow: "0 1px 3px rgba(255,255,255,0.95)",
                }}
              >
                ❄
              </span>
            ) : (
              <span
                className="block rounded-full border border-white/90 shadow-xs"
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
