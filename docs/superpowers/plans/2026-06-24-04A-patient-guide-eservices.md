# 04A — Patient & Visitor Guide + E-Services Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add PatientGuideSection and EServicesSection to the homepage after DepartmentsPreviewSection, with all CTAs disabled/future-only (no verified routes exist yet).

**Architecture:** Two new server components importing typed data from site.ts. Each section has a paired UI card component following the existing PatientPathCard/DepartmentPreviewCard pattern. All icons are inline SVGs; no external libraries. E-service CTAs render as `aria-disabled` spans to avoid 404 links.

**Tech Stack:** Next.js 16.2.9 App Router, React 19, TypeScript 5, Tailwind CSS v4, IBM Plex Sans Arabic, no new packages.

## Global Constraints

- No invented phone numbers, emails, statistics, contact details, or medical claims
- No backend, database, Supabase, appointments, booking, login, or admin panel
- No GSAP, Framer Motion, or JS animation libraries — CSS-only hover effects
- No new npm packages
- All e-service CTAs disabled with "قريباً" badge until verified routes exist
- Preserve existing sections unchanged (Hero, PatientPaths, EmergencyStrip, ClinicsPreview, DepartmentsPreview)
- Must pass `npm run lint` and `npm run build`
- Arabic RTL layout; `dir="rtl"` is set on `<html>` globally
- Section background alternation: DepartmentsPreview=`bg-white` → PatientGuide=`bg-[#F7FAF9]` → EServices=`bg-white`

---

## File Map

| Action | File | Responsibility |
|---|---|---|
| Modify | `src/data/site.ts` | Add `PatientGuideStep` interface + `patientGuideSteps` array; add `EServiceStatus` type + `EService` interface + `eServices` array |
| Create | `src/components/ui/GuideStepCard.tsx` | Server component: step-number badge + inline SVG icon + title + description; shadow-only hover (no translate) |
| Create | `src/components/sections/PatientGuideSection.tsx` | Server component: 3-col desktop / 1-col mobile grid of GuideStepCards; `bg-[#F7FAF9]` |
| Create | `src/components/ui/EServiceCard.tsx` | Server component: icon + title + description + disabled CTA with "قريباً" badge |
| Create | `src/components/sections/EServicesSection.tsx` | Server component: 3-col desktop / 1-col mobile grid of EServiceCards; `bg-white` |
| Modify | `src/app/page.tsx` | Import and render PatientGuideSection + EServicesSection after DepartmentsPreviewSection |

---

## Task 1: Update site.ts data

**Files:**
- Modify: `src/data/site.ts` (append after `featuredDepartments`, before `themeTokens`)

**Interfaces:**
- Produces: `PatientGuideStep`, `patientGuideSteps`, `EServiceStatus`, `EService`, `eServices`

- [ ] **Step 1: Append PatientGuideStep interface and data**

Add after the `featuredDepartments` array and before `// ── Theme tokens`:

```typescript
// ── Patient Guide Steps ────────────────────────────────────────────────────

export interface PatientGuideStep {
  id: string
  step: number
  title: string
  description: string
}

export const patientGuideSteps: PatientGuideStep[] = [
  {
    id: 'before-visit',
    step: 1,
    title: 'قبل الزيارة',
    description:
      'تعرّف على العيادات والخدمات المناسبة، وجهّز بياناتك الأساسية قبل الوصول.',
  },
  {
    id: 'during-visit',
    step: 2,
    title: 'أثناء الزيارة',
    description:
      'اتبع تعليمات الاستقبال والكوادر الطبية للوصول إلى الخدمة المطلوبة بوضوح.',
  },
  {
    id: 'after-visit',
    step: 3,
    title: 'بعد الزيارة',
    description:
      'احتفظ بتعليمات الطبيب ونتائج الفحوصات، وتابع المراجعة عند الحاجة.',
  },
]

// ── E-Services ─────────────────────────────────────────────────────────────

export type EServiceStatus = 'available' | 'future'

export interface EService {
  id: string
  title: string
  description: string
  cta: string
  href: string | null
  status: EServiceStatus
}

export const eServices: EService[] = [
  {
    id: 'inquiries',
    title: 'الاستفسارات',
    description: 'إرسال الاستفسارات العامة ومتابعة ما يتعلق بالخدمات المتاحة.',
    cta: 'الانتقال إلى الخدمة',
    href: null,
    status: 'future',
  },
  {
    id: 'complaints',
    title: 'الشكاوى والمقترحات',
    description: 'إرسال الملاحظات والمقترحات لتحسين تجربة المراجعين والزوار.',
    cta: 'الانتقال إلى الخدمة',
    href: null,
    status: 'future',
  },
  {
    id: 'instructions',
    title: 'تعليمات الخدمات الإلكترونية',
    description: 'قراءة التعليمات والإرشادات الخاصة باستخدام الخدمات الإلكترونية.',
    cta: 'قراءة التعليمات',
    href: null,
    status: 'future',
  },
]
```

- [ ] **Step 2: Verify TypeScript compiles** — `npm run build` will catch errors in later Task 7.

---

## Task 2: Create GuideStepCard.tsx

**Files:**
- Create: `src/components/ui/GuideStepCard.tsx`

**Interfaces:**
- Consumes: `PatientGuideStep` fields (step, title, description); inline SVG icon passed as `ReactNode`
- Produces: self-contained card for use in PatientGuideSection

- [ ] **Step 1: Create the file**

```typescript
// src/components/ui/GuideStepCard.tsx
import type { ReactNode } from 'react'

interface GuideStepCardProps {
  step: number
  title: string
  description: string
  icon: ReactNode
}

export default function GuideStepCard({
  step,
  title,
  description,
  icon,
}: GuideStepCardProps) {
  return (
    <div
      className={[
        'flex flex-col rounded-2xl bg-white p-6',
        'border border-[rgba(0,0,0,0.08)]',
        'hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]',
        'transition-shadow duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Step badge + icon row */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0E9F8C] text-white text-sm font-bold"
          aria-hidden="true"
        >
          {step}
        </span>
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf7f4] shrink-0"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>

      <h3 className="font-semibold text-lg text-[#17324D] leading-snug mb-2">
        {title}
      </h3>

      <p className="text-[#667085] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}
```

---

## Task 3: Create PatientGuideSection.tsx

**Files:**
- Create: `src/components/sections/PatientGuideSection.tsx`

**Interfaces:**
- Consumes: `patientGuideSteps` from `@/data/site`; `GuideStepCard` from `@/components/ui/GuideStepCard`
- Produces: `<section id="patient-guide">` ready for page.tsx

- [ ] **Step 1: Create the file with inline SVG icons**

```typescript
// src/components/sections/PatientGuideSection.tsx
import type { ReactNode } from 'react'
import { patientGuideSteps } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import GuideStepCard from '@/components/ui/GuideStepCard'

function BeforeVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Calendar frame */}
      <rect x="2.5" y="4.5" width="17" height="15" rx="2" stroke="#007A5A" strokeWidth="1.75" />
      <path d="M15 2.5v4M7 2.5v4M2.5 9h17" stroke="#007A5A" strokeWidth="1.75" strokeLinecap="round" />
      {/* Checkmark on calendar */}
      <path d="M7.5 13.5l2 2 5-4" stroke="#007A5A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DuringVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Person silhouette */}
      <circle cx="11" cy="6" r="3" stroke="#0E9F8C" strokeWidth="1.75" />
      {/* Body */}
      <path d="M5 19c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
      {/* Direction arrow (forward) */}
      <path d="M16 14l2 2-2 2" stroke="#0E9F8C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AfterVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Document */}
      <rect x="4" y="2.5" width="14" height="17" rx="2" stroke="#17324D" strokeWidth="1.75" />
      {/* Lines */}
      <path d="M7.5 8h7M7.5 11.5h7M7.5 15h4" stroke="#17324D" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function getStepIcon(id: string): ReactNode {
  if (id === 'before-visit') return <BeforeVisitIcon />
  if (id === 'during-visit') return <DuringVisitIcon />
  return <AfterVisitIcon />
}

export default function PatientGuideSection() {
  return (
    <section
      id="patient-guide"
      aria-labelledby="patient-guide-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="patient-guide-heading"
          title="دليل المريض والزائر"
          subtitle="إرشادات مختصرة تساعدك على الاستعداد للزيارة والاستفادة من الخدمات بسهولة."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {patientGuideSteps.map((step) => (
            <GuideStepCard
              key={step.id}
              step={step.step}
              title={step.title}
              description={step.description}
              icon={getStepIcon(step.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## Task 4: Create EServiceCard.tsx

**Files:**
- Create: `src/components/ui/EServiceCard.tsx`

**Interfaces:**
- Consumes: `EService` fields (title, description, cta, href, status); inline SVG icon as `ReactNode`
- Produces: card that renders an active `<a>` when `status === 'available'` and `href` is set, otherwise a disabled `<span role="button" aria-disabled="true">`

- [ ] **Step 1: Create the file**

```typescript
// src/components/ui/EServiceCard.tsx
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { EServiceStatus } from '@/data/site'

interface EServiceCardProps {
  title: string
  description: string
  cta: string
  href: string | null
  status: EServiceStatus
  icon: ReactNode
}

export default function EServiceCard({
  title,
  description,
  cta,
  href,
  status,
  icon,
}: EServiceCardProps) {
  const isActive = status === 'available' && href !== null

  return (
    <div
      className={[
        'flex flex-col rounded-2xl bg-white p-6',
        'border border-[rgba(0,0,0,0.08)]',
        'hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(0,0,0,0.09)]',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Icon */}
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf7f4] mb-4 shrink-0"
        aria-hidden="true"
      >
        {icon}
      </span>

      <h3 className="font-semibold text-lg text-[#17324D] leading-snug mb-2">
        {title}
      </h3>

      <p className="text-[#667085] text-sm leading-relaxed flex-1 mb-5">
        {description}
      </p>

      {/* CTA */}
      {isActive ? (
        <Link
          href={href!}
          className="inline-flex items-center gap-1.5 font-medium text-sm text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M9 3L5 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      ) : (
        <span
          role="button"
          aria-disabled="true"
          className="inline-flex items-center gap-2 text-sm text-[#667085] opacity-60 cursor-default select-none"
        >
          {cta}
          <span className="text-xs bg-[#F7FAF9] border border-[rgba(0,0,0,0.08)] text-[#667085] px-2 py-0.5 rounded-full font-normal">
            قريباً
          </span>
        </span>
      )}
    </div>
  )
}
```

---

## Task 5: Create EServicesSection.tsx

**Files:**
- Create: `src/components/sections/EServicesSection.tsx`

**Interfaces:**
- Consumes: `eServices` from `@/data/site`; `EServiceCard` from `@/components/ui/EServiceCard`
- Produces: `<section id="e-services">` ready for page.tsx

- [ ] **Step 1: Create the file with inline SVG icons**

```typescript
// src/components/sections/EServicesSection.tsx
import type { ReactNode } from 'react'
import { eServices } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import EServiceCard from '@/components/ui/EServiceCard'

function InquiriesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Envelope */}
      <rect x="2" y="5" width="18" height="13" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path d="M2 8l9 6 9-6" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function ComplaintsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Speech bubble */}
      <path
        d="M4 4h14a2 2 0 012 2v8a2 2 0 01-2 2H8l-4 3V6a2 2 0 012-2z"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Dots inside bubble */}
      <path d="M7.5 10h.01M11 10h.01M14.5 10h.01" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function InstructionsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Document with lines */}
      <rect x="4" y="2" width="14" height="18" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path d="M7.5 8h7M7.5 12h7M7.5 16h4" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function getServiceIcon(id: string): ReactNode {
  if (id === 'inquiries') return <InquiriesIcon />
  if (id === 'complaints') return <ComplaintsIcon />
  return <InstructionsIcon />
}

export default function EServicesSection() {
  return (
    <section
      id="e-services"
      aria-labelledby="e-services-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="e-services-heading"
          title="الخدمات الإلكترونية"
          subtitle="روابط سريعة للخدمات الإلكترونية المتاحة للمراجعين والزوار."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {eServices.map((service) => (
            <EServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              cta={service.cta}
              href={service.href}
              status={service.status}
              icon={getServiceIcon(service.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

## Task 6: Update page.tsx

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `PatientGuideSection` and `EServicesSection` components
- Produces: updated homepage with 7 sections (was 5)

- [ ] **Step 1: Add two imports and two JSX elements after DepartmentsPreviewSection**

Updated `page.tsx`:
```typescript
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import PatientPathsSection from '@/components/sections/PatientPathsSection'
import EmergencyStripSection from '@/components/sections/EmergencyStripSection'
import ClinicsPreviewSection from '@/components/sections/ClinicsPreviewSection'
import DepartmentsPreviewSection from '@/components/sections/DepartmentsPreviewSection'
import PatientGuideSection from '@/components/sections/PatientGuideSection'
import EServicesSection from '@/components/sections/EServicesSection'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PatientPathsSection />
        <EmergencyStripSection />
        <ClinicsPreviewSection />
        <DepartmentsPreviewSection />
        <PatientGuideSection />
        <EServicesSection />
      </main>
      <Footer />
    </>
  )
}
```

---

## Task 7: Lint + Build

- [ ] **Run lint:** `npm run lint` — expected: no output (clean)
- [ ] **Run build:** `npm run build` — expected: `✓ Generating static pages` with no TypeScript errors

---

## Self-Review

**Spec coverage:**
- ✅ PatientGuideSection with 3 guide cards (before/during/after)
- ✅ EServicesSection with 3 e-service cards (inquiries/complaints/instructions)
- ✅ All e-service CTAs disabled/future-only with "قريباً" badge
- ✅ No 404 links — `href: null` on all services
- ✅ No invented data — content matches task spec verbatim
- ✅ Existing sections untouched
- ✅ `aria-labelledby` + `id` on section headings
- ✅ `aria-disabled="true"` on disabled CTAs
- ✅ `motion-reduce:transition-none` on animated properties
- ✅ Guide cards: shadow-only hover (no translate — document-like per blueprint)
- ✅ E-service cards: translate + shadow hover
- ✅ 1-col mobile / 3-col desktop grid in both sections
- ✅ Background alternation: F7FAF9 → white

**No placeholders present.**

**Type consistency:**
- `EServiceStatus` defined in site.ts, consumed in EServiceCard.tsx via import
- `PatientGuideStep` defined in site.ts, used for `patientGuideSteps` array
- `getStepIcon(id: string)` and `getServiceIcon(id: string)` match ids in the data arrays exactly
