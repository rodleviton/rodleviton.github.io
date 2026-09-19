# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences that must be served by one surface, without the site choosing
between them:

- **Peers.** Other developers, often arriving from a shared link, idly curious
  and ready to leave. They are the ones who might pass it on.
- **Prospective employers and clients.** Evaluating whether Rod is excellent and
  what he has actually shipped. They need substance, quickly, and they are not
  here to play.

The job the visitor is doing, confirmed with Rod: they **take it apart to see
inside, and they watch it perform**. Discovery and spectacle.

They are not expected to configure anything or make it theirs, so token sliders
and "share your version" are the wrong affordance. They are not expected to
stress it to failure either. They are expected to find the machinery underneath
the surface, and to be shown it rather than made to operate it.

## Product Purpose

Rod Leviton's personal portfolio. It exists to show what he has built and to be
memorable to people who build things for a living. It is explicitly not a hub
for his other brands (Reactive Pixels, Mechaforge / Mini Mecha), which run
separately. Success is a peer who stops, and an evaluator who leaves knowing what
he ships.

## Positioning

Twenty years of front-end, currently owning every user-facing surface at GYRO, an
independent Australian music distributor. Outside that he designs and ships his
own products across web, native macOS, games, and physically manufactured goods.

Design systems are his stated strength and the thing he most wants to lead into.
On this site the design system is **both the subject and the material**: it is
what is being demonstrated, and it is what the site is made from. Neither is
subordinate to the other.

## Operating Context

A single static page, exported by Next.js and served from GitHub Pages. No
backend, no database, no authentication. Visitors arrive cold from a link, on
desktop or phone, and either bounce in under a minute or stay and poke at it.

## Capabilities and Constraints

- **Static export only.** `output: "export"`; nothing can depend on a server at
  request time.
- **Single page.** All content currently lives on `/`.
- **No visible email address.** Confirmed by Rod. Any contact route must not
  publish one in the markup.
- **Employer work is screenshot-only.** GYRO's customer and admin dashboards can
  be shown as images. No live links, and the admin surface carries real customer
  data that would need scrubbing before any capture is published.
- **No Recast dependency.** Removed deliberately; do not reintroduce it.
- **Open decision:** Rod's exact job title at GYRO is unconfirmed and currently
  carries a placeholder in `data/experience.tsx`.

## Brand Commitments

Rod made the incumbent look binding: *"I like the general aesthetic... let's just
use that as the design aesthetic foundation."* That means the existing dark
default, the dotted blueprint rule system, the crimson accent, and the
Montserrat-over-Inter pairing are preserved rather than replaced.

Reference for register, drawn from his own vault and his `forge` design language:
technical, monochrome plus one saturated accent, terminal and HUD, monospace
detail, hairlines, spec-sheet microcopy. Roughly half his personal reference
collection is physical-object material: mecha, scale models, control panels,
knobs, decals.

## Evidence on Hand

Real, verifiable, and currently under-used:

- **Mini Mecha** (`minimecha.com`) — shipped, revenue-real. 867 commits, Stripe,
  bespoke CMS. Product renders available at `~/Code/minimecha/media/`.
- **InSitue** (`insitue.com`) — shipped paid SaaS. Four live npm packages, an
  editor plugin, Stripe billing across three tiers.
- **EKO** (`reactivepixels.com/eko`) — released native Mac client, notarised,
  Homebrew tap. ~3,700 lines of Rust DSP. Screenshots at `~/Code/eko/screenshots/`.
- **Groove Unit** — Godot and Rust game. Engine complete, 1,002 finished sprites
  at `~/Code/grooveunit-steam/content/buddy/`, 358 tests, **no store page**.
- **Recast** (`@rpxl/recast`) — maintained npm library, 62 downloads in 30 days.
- **GYRO** — customer dashboard, admin dashboard, marketing. Screenshots only.

Absences that must not be papered over: no testimonials, no client quotes, no
traffic or revenue figures, no live links to employer work.

## Product Principles

1. **A claim must be falsifiable.** This is Rod's own pattern, shipped twice:
   EKO's signal-path seal downgrades itself when bit-perfect stops being true,
   and Lumra's search strength is measured against the whole catalogue so the top
   result can say "not a match". The site must hold itself to the same standard.
2. **Unfinished work is stated, not hidden.** "Engine complete, 1,002 sprites, no
   store page" is more interesting than silence, and more honest than implying
   it shipped.
3. **Serve the sixty-second peer and the serious evaluator with one surface.**
   Neither gets a degraded version.
4. **Spectacle is opt-in.** Someone who only wants to read must never pay a tax
   to get to the content.
5. **Nothing self-assessed.** No invented ratings, scores, or numbers. Values are
   measured, derived, or omitted.

## Accessibility & Inclusion

No formal standard was established with Rod. One product-specific requirement
follows from the confirmed job: because the surface is meant to come apart and
perform, `prefers-reduced-motion` must be honoured, and the content must remain
fully readable and operable with every effect disabled and the page fully
assembled.
