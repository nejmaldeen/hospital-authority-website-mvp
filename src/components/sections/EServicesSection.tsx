import type { ReactNode } from 'react'
import { eServices } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import EServiceCard from '@/components/ui/EServiceCard'

function InquiriesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="18" height="13" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path
        d="M2 8l9 6 9-6"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ComplaintsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M4 4h14a2 2 0 012 2v8a2 2 0 01-2 2H8l-4 3V6a2 2 0 012-2z"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10h.01M11 10h.01M14.5 10h.01"
        stroke="#0E9F8C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function InstructionsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="4" y="2" width="14" height="18" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path
        d="M7.5 8h7M7.5 12h7M7.5 16h4"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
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
      className="bg-[#F7FAF9] py-16 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="e-services-heading"
          eyebrow="الخدمات الرقمية"
          title="الخدمات الإلكترونية"
          subtitle="خدمات رقمية مبسطة تساعد المراجع على الوصول للمعلومة الصحيحة والتواصل مع القسم المناسب."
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
