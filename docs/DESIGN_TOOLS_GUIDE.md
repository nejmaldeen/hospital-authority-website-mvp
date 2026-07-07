# Design Tools Guide

## Available Skills (D:\my-tools\skills\)

The following skills are available and approved for use in this project:

| Skill | Path | Purpose |
|---|---|---|
| minimalist-ui | `D:\my-tools\skills\minimalist-ui\SKILL.md` | Clean spacing, editorial typography, no heavy shadows |
| responsive-design | `D:\my-tools\skills\responsive-design\SKILL.md` | Mobile-first layout, container queries, fluid type |
| make-interfaces-feel-better | `D:\my-tools\skills\make-interfaces-feel-better\SKILL.md` | Concentric radius, shadows, scale-on-press, tabular nums |
| fixing-accessibility | `D:\my-tools\skills\fixing-accessibility\SKILL.md` | ARIA labels, keyboard nav, focus management |
| web-component-design | `D:\my-tools\skills\web-component-design\SKILL.md` | Component API design, composition patterns |
| design-taste-frontend | `D:\my-tools\skills\design-taste-frontend\SKILL.md` | Anti-slop patterns, dial inference, pre-flight checklist |

## Dial Settings for This Project

Based on the design-taste-frontend skill dial inference for a trust-first public-sector hospital site:

- `DESIGN_VARIANCE: 3` — Predictable, symmetrical, ordered. No experimental asymmetry.
- `MOTION_INTENSITY: 2` — CSS-only. Hero fade-in on load, hover states on cards/links only.
- `VISUAL_DENSITY: 5` — Standard web spacing. Not sparse art-gallery, not packed dashboard.

## Visual Style Summary

- **Palette**: navy + medical green + teal + off-white. One accent. No AI-purple gradients.
- **Typography**: IBM Plex Sans Arabic. No Inter, no Roboto, no generic defaults.
- **Cards**: White background, soft shadow, 16px radius. No glassmorphism.
- **Shadows**: Custom layered shadows, not Tailwind's default `shadow-md`.
- **Borders**: `rgba(0,0,0,0.06-0.08)` — near-invisible structural borders.
- **Focus rings**: 2px solid #007A5A with 3px offset — all interactive elements.

## Forbidden Effects (Cinematic Refs — DO NOT USE in any phase)

From `D:\my-tools\cinematic-refs\` — these reference files exist for study only. Do not use:

- glitch-effect
- image-trail
- cursor-reactive
- magnetic-grid
- text-scramble
- particle-button
- mesh-gradient
- zoom-parallax
- horizontal-scroll (page-hijack)
- dock-nav
- dynamic-island
- coverflow
- split-scroll
- curtain-reveal

## Allowed Motion in Phase 01A

- `@keyframes fadeInUp` — hero title, subtitle, CTAs on page load (CSS only)
- `hover:-translate-y-1` — card lift on hover (CSS only)
- `transition-[transform,box-shadow]` — card shadow transition (CSS only)
- `active:scale-[0.96]` — button press feedback (CSS only)

No GSAP. No Framer Motion. No JS animation libraries.
