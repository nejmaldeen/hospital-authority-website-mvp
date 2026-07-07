import type { ReactNode } from 'react'
import { eServices } from '@/data/eServices'
import EServiceDirectoryCard from '@/components/ui/EServiceDirectoryCard'

function InquiriesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="18" height="13" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path d="M2 8l9 6 9-6" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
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
      <path d="M7.5 10h.01M11 10h.01M14.5 10h.01" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function InstructionsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="4" y="2" width="14" height="18" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path d="M7.5 8h7M7.5 12h7M7.5 16h4" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function getIcon(slug: string): ReactNode {
  if (slug === 'inquiries') return <InquiriesIcon />
  if (slug === 'complaints') return <ComplaintsIcon />
  return <InstructionsIcon />
}

export default function EServicesDirectorySection() {
  return (
    <section
      aria-labelledby="eservices-dir-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            الخدمات الإلكترونية
          </p>
          <h2
            id="eservices-dir-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            دليل الخدمات الإلكترونية
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            استعرض الخدمات والتعليمات الإلكترونية المتاحة، وسيتم تحديث الروابط عند توفرها رسمياً.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {eServices.map((service) => (
            <EServiceDirectoryCard
              key={service.slug}
              service={service}
              icon={getIcon(service.slug)}
            />
          ))}
        </div>

        {/* Notice block */}
        <div
          className="mt-12 rounded-2xl border border-[rgba(14,159,140,0.2)] bg-[#f0faf8] p-6"
          role="note"
          aria-label="تنبيه بشأن الخدمات الإلكترونية"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 shrink-0 text-[#0E9F8C]" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 9v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-[#17324D] text-sm mb-1">ملاحظة</p>
              <p className="text-sm text-[#667085] leading-relaxed">
                الخدمات المعروضة في النسخة التجريبية تعتمد على نموذج استفسار مبسط يحفظ البيانات في المتصفح. لا يوجد حجز إلكتروني مؤكد — استخدم &quot;طلب موعد&quot; كاستفسار للتواصل مع القسم المناسب.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
