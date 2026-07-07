import { patientPaths } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import PatientPathCard from '@/components/ui/PatientPathCard'
import type { ReactNode } from 'react'

/* ─── Inline SVG icons — one per patient path ─── */

function NewPatientIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Clipboard body */}
      <rect x="3.5" y="4.5" width="15" height="15" rx="2" stroke="#007A5A" strokeWidth="1.75" />
      {/* Clipboard top notch */}
      <path
        d="M8 4.5V3.5a1 1 0 012 0v1h2V3.5a1 1 0 012 0v1"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Lines on clipboard */}
      <path
        d="M7 10h8M7 13h5"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function EmergencyPathIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Pulse / heartbeat line */}
      <path
        d="M1 11h4l2-5 3 9 3-6 2 2h6"
        stroke="#C83240"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function OutpatientIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {/* Calendar frame */}
      <rect x="2.5" y="4.5" width="17" height="15" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path
        d="M15 2.5v4M7 2.5v4M2.5 9h17"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Day dots */}
      <path
        d="M7 13h.01M11 13h.01M15 13h.01M7 16.5h.01M11 16.5h.01"
        stroke="#0E9F8C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function getPathIcon(id: string): ReactNode {
  if (id === 'new-patient') return <NewPatientIcon />
  if (id === 'emergency') return <EmergencyPathIcon />
  return <OutpatientIcon />
}

export default function PatientPathsSection() {
  return (
    <section
      aria-labelledby="patient-paths-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="patient-paths-heading"
          eyebrow="مساراتك"
          title="كيف نساعدك؟"
          subtitle="اختر المسار الأقرب لاحتياجك للوصول إلى الخدمة المناسبة بسرعة."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {patientPaths.map((path) => (
            <PatientPathCard
              key={path.id}
              titleAr={path.titleAr}
              descriptionAr={path.descriptionAr}
              ctaLabel={path.ctaLabel}
              ctaHref={path.ctaHref}
              isEmergency={path.isEmergency}
              icon={getPathIcon(path.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
