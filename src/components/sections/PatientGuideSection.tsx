import type { ReactNode } from 'react'
import { patientGuideSteps } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import GuideStepCard from '@/components/ui/GuideStepCard'

function BeforeVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2.5" y="4.5" width="17" height="15" rx="2" stroke="#007A5A" strokeWidth="1.75" />
      <path
        d="M15 2.5v4M7 2.5v4M2.5 9h17"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M7.5 13.5l2 2 5-4"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DuringVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="6.5" r="3" stroke="#0E9F8C" strokeWidth="1.75" />
      <path
        d="M5 19.5c0-3.314 2.686-6 6-6s6 2.686 6 6"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function AfterVisitIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="4" y="2.5" width="14" height="17" rx="2" stroke="#17324D" strokeWidth="1.75" />
      <path
        d="M7.5 8h7M7.5 11.5h7M7.5 15h4"
        stroke="#17324D"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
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
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="patient-guide-heading"
          eyebrow="إرشادات المريض"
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
