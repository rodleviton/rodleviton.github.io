"use client";

import { useEffect, useRef, useState } from "react";
import { useTokens } from "./token-context";

/**
 * The hero is not a picture of the design system, it is the design system
 * drawing itself. Every radius comes from the spacing ramp, every bar length
 * from the type scale, and the arc is the accent token. Drag to retune.
 */

const SIZE = 620;
const CENTRE = SIZE / 2;

/** The real spacing ramp, in rem, as the site uses it. */
const SPACING = [0.5, 1, 1.5, 2, 3, 4];
/** The real type scale, in rem. */
const TYPE_SCALE = [0.625, 0.75, 0.875, 1, 1.25, 2.25];

const HUE_PER_PIXEL = 0.9;

/** Fixes coordinate precision so server and client stringify identically. */
const px = (n: number) => Number(n.toFixed(2));

export function Instrument() {
  const { tokens, set } = useTokens();
  const [t, setT] = useState(0);
  // The instrument is a moving, measured thing. It has no business being in
  // the static export, so it renders only once the client has it.
  const [mounted, setMounted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const origin = useRef({ x: 0, hue: 0 });
  const frame = useRef<number>(0);

  useEffect(() => setMounted(true), []);

  // A slow continuous clock. The instrument is never still.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let start: number | null = null;
    const tick = (now: number) => {
      if (start === null) start = now;
      setT((now - start) / 1000);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const wrapHue = (hue: number) => ((hue % 360) + 360) % 360;

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    origin.current = { x: event.clientX, hue: tokens.accentHue };
    setIsDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    const delta = (event.clientX - origin.current.x) * HUE_PER_PIXEL;
    set({ accentHue: wrapHue(origin.current.hue + delta) });
  };

  const endDrag = (event: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    setIsDragging(false);
  };

  // Rings are the spacing ramp, scaled by density. The scale is visible.
  const rings = SPACING.map((rem, index) => ({
    rem,
    radius: 60 + rem * 52 * tokens.density,
    ticks: 24 + index * 18,
    drift: (index % 2 === 0 ? 1 : -1) * t * (2.2 + index * 0.35),
  }));

  const outer = rings[rings.length - 1].radius;

  // The centre form is the type scale, mirrored.
  const bars = [...TYPE_SCALE].reverse().flatMap((rem, index) => {
    const breathe = 1 + Math.sin(t * 0.9 + index * 0.55) * 0.07;
    return [
      { key: `u${index}`, y: CENTRE - index * 13 - 8, w: rem * 96 * breathe },
      { key: `d${index}`, y: CENTRE + index * 13 + 8, w: rem * 96 * breathe },
    ];
  });

  const orbitAngle = t * 0.55;

  if (!mounted) {
    return <div style={{ width: SIZE, height: SIZE }} className="max-w-full" />;
  }

  return (
    <div className="relative flex items-center justify-center">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width={SIZE}
        height={SIZE}
        role="slider"
        tabIndex={0}
        aria-label="Accent hue. Drag across, or use the arrow keys, to retune the whole site."
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(tokens.accentHue)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 15 : 3;
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            set({ accentHue: wrapHue(tokens.accentHue + step) });
          }
          if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            set({ accentHue: wrapHue(tokens.accentHue - step) });
          }
        }}
        className="max-w-full touch-none cursor-ew-resize select-none focus-visible:outline-1 focus-visible:outline-accent"
      >
        {rings.map((ring) => (
          <g
            key={ring.rem}
            transform={`rotate(${px(ring.drift)} ${CENTRE} ${CENTRE})`}
            className="text-foreground-muted"
          >
            {Array.from({ length: ring.ticks }, (_, index) => {
              const angle = (index / ring.ticks) * Math.PI * 2;
              const inner = ring.radius - 5;
              return (
                <line
                  key={index}
                  x1={px(CENTRE + Math.cos(angle) * inner)}
                  y1={px(CENTRE + Math.sin(angle) * inner)}
                  x2={px(CENTRE + Math.cos(angle) * ring.radius)}
                  y2={px(CENTRE + Math.sin(angle) * ring.radius)}
                  stroke="currentColor"
                  strokeWidth={1}
                  opacity={0.22}
                />
              );
            })}
          </g>
        ))}

        {/* The accent arc: the token, made visible, at the outer edge */}
        <circle
          cx={CENTRE}
          cy={CENTRE}
          r={outer + 16}
          fill="none"
          stroke="currentColor"
          className="text-foreground-muted"
          strokeWidth={1}
          opacity={0.18}
        />
        <circle
          cx={CENTRE}
          cy={CENTRE}
          r={outer + 16}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={3}
          strokeLinecap="butt"
          strokeDasharray={`${(tokens.accentHue / 360) * 2 * Math.PI * (outer + 16)} ${2 * Math.PI * (outer + 16)}`}
          transform={`rotate(-90 ${CENTRE} ${CENTRE})`}
        />

        {bars.map((bar) => (
          <rect
            key={bar.key}
            x={px(CENTRE - bar.w / 2)}
            y={px(bar.y)}
            width={px(bar.w)}
            height={4}
            fill="var(--accent)"
            opacity={0.62}
          />
        ))}

        {/* One orbiting marker, so the eye has somewhere to land */}
        <circle
          cx={px(CENTRE + Math.cos(orbitAngle) * (outer + 16))}
          cy={px(CENTRE + Math.sin(orbitAngle) * (outer + 16))}
          r={5}
          fill="var(--accent)"
        />
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
        <span className="text-2xs font-heading uppercase tracking-widest text-foreground-muted">
          {isDragging ? (
            <span className="text-accent">
              --accent {Math.round(tokens.accentHue)}&#176;
            </span>
          ) : (
            "Drag to retune"
          )}
        </span>
      </div>
    </div>
  );
}
