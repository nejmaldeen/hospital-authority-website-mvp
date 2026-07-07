import { aboutContent } from '@/data/about'
import AboutInfoCard from '@/components/ui/AboutInfoCard'

function HighlightIcon({ id }: { id: string }) {
  if (id === 'services') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="16" height="16" rx="3" stroke="#007A5A" strokeWidth="1.75" />
        <path d="M10 6v8M6 10h8" stroke="#007A5A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (id === 'clinics') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 17V8l7-5 7 5v9" stroke="#0E9F8C" strokeWidth="1.75" strokeLinejoin="round" />
        <rect x="7.5" y="11" width="5" height="6" rx="1" stroke="#0E9F8C" strokeWidth="1.75" />
      </svg>
    )
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="7" r="3.5" stroke="#17324D" strokeWidth="1.75" />
      <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="#17324D" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

const iconBg: Record<string, string> = {
  services: 'bg-[#edf7f4]',
  clinics: 'bg-[#e6f6f4]',
  staff: 'bg-[#eef2f7]',
}

export default function AboutPageSection() {
  const { summary, mission, vision, location, locationNote, highlights } = aboutContent

  return (
    <section
      aria-labelledby="about-page-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Summary */}
        <div className="mb-12">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            نبذة عن الهيئة
          </p>
          <h2
            id="about-page-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug mb-5"
          >
            هيئة مستشفى مأرب العام
          </h2>
          <p className="max-w-3xl text-base text-[#444] leading-relaxed text-right">
            {summary}
          </p>
        </div>

        {/* Mission + Vision row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <AboutInfoCard label="رسالتنا" variant="accent">
            {mission}
          </AboutInfoCard>
          <AboutInfoCard label="رؤيتنا">
            {vision}
          </AboutInfoCard>
        </div>

        {/* Highlights */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-[#17324D] mb-6 text-right">
            المرتكزات والمحاور
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {highlights.map((h) => (
              <div
                key={h.id}
                className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-[rgba(0,0,0,0.07)] text-right"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg[h.id] ?? 'bg-[#edf7f4]'}`}
                  aria-hidden="true"
                >
                  <HighlightIcon id={h.id} />
                </span>
                <div>
                  <p className="font-semibold text-[#17324D] text-sm mb-1">{h.label}</p>
                  <p className="text-xs text-[#667085] leading-relaxed">{h.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <AboutInfoCard label="الموقع">
          <p className="font-semibold text-[#17324D] mb-1">{location}</p>
          <p className="text-[#667085]">{locationNote}</p>
        </AboutInfoCard>

        {/* Content notice */}
        <div
          className="mt-10 rounded-2xl border border-[rgba(14,159,140,0.2)] bg-[#f0faf8] p-6"
          role="note"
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
              <p className="font-semibold text-[#17324D] text-sm mb-1">ملاحظة المحتوى</p>
              <p className="text-sm text-[#667085] leading-relaxed">
                يقتصر عرض معلومات الهيئة على ما تم التحقق منه من المصادر الرسمية. سيتم إضافة التفاصيل — كتاريخ التأسيس والإحصاءات وكلمة رئيس الهيئة — عند توفرها.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
