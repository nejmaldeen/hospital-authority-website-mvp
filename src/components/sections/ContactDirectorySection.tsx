import type { ReactNode } from 'react'
import { contactItems } from '@/data/contact'
import ContactInfoCard from '@/components/ui/ContactInfoCard'

function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2a6 6 0 016 6c0 4-6 10-6 10S4 12 4 8a6 6 0 016-6z"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8" r="2" stroke="#0E9F8C" strokeWidth="1.75" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6.5 2.5h7a1 1 0 011 1v13a1 1 0 01-1 1h-7a1 1 0 01-1-1v-13a1 1 0 011-1z"
        stroke="#0E9F8C"
        strokeWidth="1.75"
      />
      <circle cx="10" cy="14.5" r="0.75" fill="#0E9F8C" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="16" height="11" rx="2" stroke="#0E9F8C" strokeWidth="1.75" />
      <path d="M2 7.5l8 5 8-5" stroke="#0E9F8C" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function getIcon(id: string): ReactNode {
  if (id === 'location') return <LocationIcon />
  if (id === 'phone') return <PhoneIcon />
  return <EmailIcon />
}

export default function ContactDirectorySection() {
  return (
    <section
      aria-labelledby="contact-dir-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            التواصل
          </p>
          <h2
            id="contact-dir-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            معلومات التواصل
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            تُعرض معلومات التواصل فقط بعد التحقق من مصادرها الرسمية.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contactItems.map((item) => (
            <ContactInfoCard
              key={item.id}
              item={item}
              icon={getIcon(item.id)}
            />
          ))}
        </div>

        {/* Notice block */}
        <div
          className="mt-12 rounded-2xl border border-[rgba(14,159,140,0.2)] bg-[#f0faf8] p-6"
          role="note"
          aria-label="تنبيه بشأن معلومات التواصل"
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
              <p className="font-semibold text-[#17324D] text-sm mb-1">تنبيه</p>
              <p className="text-sm text-[#667085] leading-relaxed">
                سيتم تحديث معلومات التواصل الكاملة — الهاتف والبريد الإلكتروني ووسائل التواصل الاجتماعي — بعد التحقق من المصادر الرسمية. لا نضيف بيانات غير مؤكدة.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
