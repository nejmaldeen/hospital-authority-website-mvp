# Build Steps — هيئة مستشفى مأرب العام

Each phase is a separate development session. Complete and review each phase before starting the next.

---

## Phase 01A — Foundation + Header + Hero [CURRENT]

**Status: In Progress**

Goals:
- Initialize Next.js App Router project (TypeScript + Tailwind v4 + ESLint)
- Create all required folder structure
- Write documentation files (docs/)
- Create design data file (src/data/site.ts)
- Build Header: RTL-first, sticky, mobile menu, logo placeholder
- Build HeroSection: professional gradient, title/subtitle/CTAs, floating CTA cards
- Build temporary Footer: identity + nav only
- Pass lint and build

Deliverables:
- `/` homepage renders cleanly
- Three CTA cards visible and linked
- Mobile layout usable
- No fake data
- lint passes
- build succeeds

---

## Phase 02A — Patient Paths + Clinics Preview

Goals:
- Patient paths section (new patient, emergency, outpatient)
- Clinics preview grid (using verified data when available)
- `/clinics` placeholder or basic page

---

## Phase 03A — Departments Preview + Patient Guide

Goals:
- Departments preview section
- Patient and visitor guide (sticky cards or accordion)
- `/departments` placeholder or basic page

---

## Phase 04A — E-Services + Specialists Preview

Goals:
- E-services section (cards linking to services)
- Specialists preview (name, specialty only — no invented data)
- `/specialists` and `/e-services` basic pages

---

## Phase 05A — Media + About + FAQ + Full Footer

Goals:
- News/media section (real content only)
- About preview section
- FAQ accordion
- Full footer with all columns
- `/contact` page (without real form sending until backend is ready)

---

## Phase 06A — Inner Pages

Goals:
- Full `/clinics` page
- Full `/departments` page
- Full `/specialists` page
- Full `/about` page
- `/e-services` page

---

## Phase 07A — QA + Mobile + Accessibility

Goals:
- Full mobile review on real devices
- WCAG AA contrast audit
- Keyboard navigation test
- Screen reader test
- Lighthouse score audit (LCP, INP, CLS)
- Final performance optimizations

---

## Running the Project

```bash
# Install dependencies (already done on first setup)
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Lint check
npm run lint

# Production build
npm run build

# Start production server (after build)
npm run start
```
