"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MiniMecha } from "@/components/logos/mini-mecha";

/**
 * The site showing its own construction.
 *
 * One real project entry, lifted out of the page and separated into the layers
 * it is actually made of: the surface you normally see, the components beneath
 * it, the spacing that positions them, the type scale that sizes them, and the
 * tokens everything resolves to. Scroll drives the separation. Nothing here is
 * a diagram of the system; it is the system, pulled apart.
 */

/** Depth order, furthest first. The surface sits on top because it always does. */
const LAYERS = ["tokens", "type", "spacing", "components", "surface"] as const;

const SHEET = "relative w-[680px] max-w-[88vw]";

export function ExplodedView() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  // One choreography: the stack tips into an axonometric view, then the plates
  // draw apart along the axis you are now looking down.
  const tilt = useTransform(scrollYProgress, [0, 0.3, 0.95, 1], [0, 46, 46, 38]);
  const turn = useTransform(scrollYProgress, [0, 0.3], [0, -15]);
  const spread = useTransform(scrollYProgress, [0.22, 0.9], [0, 1]);
  const recentre = useTransform(spread, [0, 1], [0, 150]);

  return (
    <section ref={section} className="relative h-[340vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <motion.div
          style={{ perspective: 1800, y: reduced ? 0 : recentre }}
          className="flex w-full flex-col items-center"
        >
          <motion.div
            style={{
              transformStyle: "preserve-3d",
              rotateX: reduced ? 0 : tilt,
              rotateZ: reduced ? 0 : turn,
            }}
            className="grid place-items-center"
          >
            {LAYERS.map((layer, index) => (
              <Layer
                key={layer}
                name={layer}
                index={index}
                spread={spread}
                reduced={Boolean(reduced)}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface LayerProps {
  name: (typeof LAYERS)[number];
  index: number;
  spread: ReturnType<typeof useTransform<number, number>>;
  reduced: boolean;
}

function Layer({ name, index, spread, reduced }: LayerProps) {
  // Plates lift toward the viewer along the axis the tilt exposes, so the
  // surface ends up highest and the tokens stay at the bottom of the stack.
  const z = useTransform(spread, [0, 1], [0, index * 155]);
  const label = useTransform(spread, [0.3, 0.6], [0, 1]);

  if (reduced) {
    // Assembled and readable, with no depth trick and nothing hidden.
    return index === LAYERS.length - 1 ? (
      <div className={`${SHEET} [grid-area:1/1]`}>{renderLayer(name)}</div>
    ) : null;
  }

  return (
    <motion.div
      style={{ z }}
      className={`${SHEET} [grid-area:1/1] border border-foreground-muted/15 bg-background shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]`}
    >
      {renderLayer(name)}
      <motion.span
        style={{ opacity: label }}
        className="absolute right-4 top-4 text-2xs font-heading uppercase tracking-widest text-foreground-muted"
      >
        {name}
      </motion.span>
    </motion.div>
  );
}

function renderLayer(name: (typeof LAYERS)[number]) {
  switch (name) {
    case "surface":
      return <SurfaceLayer />;
    case "components":
      return <ComponentsLayer />;
    case "spacing":
      return <SpacingLayer />;
    case "type":
      return <TypeLayer />;
    case "tokens":
      return <TokensLayer />;
  }
}

/** Exactly what a project entry looks like everywhere else on the page. */
function SurfaceLayer() {
  return (
    <div className="flex flex-col gap-4 bg-background p-6">
      <div className="flex gap-3">
        <div className="size-6 shrink-0 text-foreground-muted">
          <MiniMecha />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold font-heading uppercase leading-none">
            Mini Mecha
          </h3>
          <span className="text-xs font-heading leading-none text-foreground-muted">
            www.minimecha.com
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="flex items-center gap-2">
          <span className="block size-1.5 bg-accent" />
          <span className="text-2xs font-heading font-semibold uppercase tracking-widest text-accent">
            Shipped
          </span>
        </span>
        <span className="text-2xs font-heading uppercase tracking-widest text-foreground-muted">
          Next.js, Supabase, Stripe
        </span>
      </div>
      <p className="text-sm leading-6">
        Numbered, finite resin garage kits. I designed the product, built the
        platform, and run it.
      </p>
    </div>
  );
}

/** The same geometry, reduced to the components that produce it. */
function ComponentsLayer() {
  const parts = [
    { name: "ProjectHeader", h: 24 },
    { name: "ProjectStatus", h: 14 },
    { name: "ProjectDescription", h: 48 },
  ];

  return (
    <div className="flex flex-col gap-4 p-6">
      {parts.map((part) => (
        <div
          key={part.name}
          style={{ height: part.h }}
          className="relative border border-accent/45"
        >
          <span className="absolute left-1 top-1 text-2xs font-heading uppercase tracking-widest text-accent/80">
            {part.name}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Only the gaps. The values are the ones the component actually uses. */
function SpacingLayer() {
  const gaps = [
    { token: "gap-3", px: 12 },
    { token: "gap-4", px: 16 },
    { token: "p-6", px: 24 },
  ];

  return (
    <div className="flex flex-col gap-4 p-6">
      {gaps.map((gap) => (
        <div key={gap.token} className="flex items-center gap-3">
          <span
            style={{ width: gap.px * 4 }}
            className="block h-2 bg-foreground-muted/30"
          />
          <span className="text-2xs font-heading uppercase tracking-widest text-foreground-muted">
            {gap.token} &#183; {gap.px}px
          </span>
        </div>
      ))}
    </div>
  );
}

/** Every text node, reduced to its place in the scale. */
function TypeLayer() {
  const steps = [
    { token: "text-sm", spec: "Montserrat 600 / 14", w: 132 },
    { token: "text-xs", spec: "Montserrat 400 / 12", w: 176 },
    { token: "text-2xs", spec: "Montserrat 600 / 10", w: 84 },
    { token: "text-sm", spec: "Inter 400 / 14 / 1.5", w: 460 },
  ];

  return (
    <div className="flex flex-col gap-4 p-6">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center gap-3">
          <span
            style={{ width: step.w }}
            className="block h-[3px] bg-foreground/55"
          />
          <span className="whitespace-nowrap text-2xs font-heading uppercase tracking-widest text-foreground-muted">
            {step.spec}
          </span>
        </div>
      ))}
    </div>
  );
}

/** The bottom. Everything above resolves to these. */
function TokensLayer() {
  const tokens = [
    { name: "--accent", swatch: "var(--accent)", value: "oklch(0.6635 0.2037 6.85)" },
    { name: "--foreground", swatch: "var(--foreground)", value: "white" },
    { name: "--foreground-muted", swatch: "var(--foreground-muted)", value: "neutral-300" },
    { name: "--text-2xs", swatch: null, value: "0.625rem" },
  ];

  return (
    <div className="flex flex-col gap-3 p-6">
      {tokens.map((token) => (
        <div key={token.name} className="flex items-center gap-3">
          <span
            style={token.swatch ? { background: token.swatch } : undefined}
            className={
              token.swatch
                ? "block size-4 shrink-0"
                : "block size-4 shrink-0 border border-foreground-muted/40"
            }
          />
          <span className="text-2xs font-heading uppercase tracking-widest text-foreground">
            {token.name}
          </span>
          <span className="text-2xs font-heading uppercase tracking-widest text-foreground-muted">
            {token.value}
          </span>
        </div>
      ))}
    </div>
  );
}
