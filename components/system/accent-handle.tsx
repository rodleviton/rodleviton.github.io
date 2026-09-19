"use client";

import { useRef, useState } from "react";
import { useTokens } from "./token-context";
import { cn } from "@/lib/utils";

/** Degrees of hue travelled per pixel dragged. */
const HUE_PER_PIXEL = 1.4;

interface AccentHandleProps {
  className?: string;
}

/**
 * The little square that marks a status is also the accent token. Drag it and
 * the whole site retunes. It is not a control that sits beside the design, it
 * is part of the design.
 */
export function AccentHandle({ className }: AccentHandleProps) {
  const { tokens, set } = useTokens();
  const [isDragging, setIsDragging] = useState(false);
  const [isEngaged, setIsEngaged] = useState(false);
  const origin = useRef({ x: 0, hue: 0 });

  const wrapHue = (hue: number) => ((hue % 360) + 360) % 360;

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    origin.current = { x: event.clientX, hue: tokens.accentHue };
    setIsDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const delta = (event.clientX - origin.current.x) * HUE_PER_PIXEL;
    set({ accentHue: wrapHue(origin.current.hue + delta) });
  };

  const endDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    event.currentTarget.releasePointerCapture(event.pointerId);
    setIsDragging(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = event.shiftKey ? 15 : 3;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      set({ accentHue: wrapHue(tokens.accentHue + step) });
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      set({ accentHue: wrapHue(tokens.accentHue - step) });
    }
  };

  const showReadout = isEngaged || isDragging;

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        role="slider"
        aria-label="Accent hue. Drag or use the arrow keys to retune the site."
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(tokens.accentHue)}
        aria-valuetext={`${Math.round(tokens.accentHue)} degrees`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setIsEngaged(true)}
        onMouseLeave={() => setIsEngaged(false)}
        onFocus={() => setIsEngaged(true)}
        onBlur={() => setIsEngaged(false)}
        className={cn(
          "block size-1.5 bg-accent touch-none transition-transform duration-200",
          "hover:scale-[2.2] focus-visible:scale-[2.2] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
          isDragging ? "scale-[2.6] cursor-ew-resize" : "cursor-ew-resize",
          className
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 top-full z-10 mt-3 -translate-x-1/2 whitespace-nowrap",
          "bg-background px-1.5 text-2xs font-heading uppercase tracking-widest text-accent",
          "transition-opacity duration-200",
          showReadout ? "opacity-100" : "opacity-0"
        )}
      >
        --accent {Math.round(tokens.accentHue)}&#176;
      </span>
    </span>
  );
}
