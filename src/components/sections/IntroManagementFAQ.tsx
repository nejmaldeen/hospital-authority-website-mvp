import { introManagementFAQ, type IntroFAQItem } from '@/data/intro'

function CheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="w-9 h-9 rounded-full bg-[#EDF7F4] flex items-center justify-center shrink-0"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M4.5 9l3 3 6-6"
          stroke="#007A5A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function ShieldIcon() {
  return (
    <span
      aria-hidden="true"
      className="w-9 h-9 rounded-full bg-[#EDF7F4] flex items-center justify-center shrink-0"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path
          d="M9 2L2.5 5v4.5c0 3.9 2.8 7.6 6.5 8.5 3.7-.9 6.5-4.6 6.5-8.5V5L9 2z"
          fill="#007A5A"
          fillOpacity="0.15"
          stroke="#007A5A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 9.5l2 2 3-3"
          stroke="#007A5A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function FAQCard({ item }: { item: IntroFAQItem }) {
  return (
    <div className="bg-white rounded-2xl border border-white/10 p-6 sm:p-7 flex flex-col gap-4 shadow-md">
      <div className="flex items-start gap-4">
        {item.iconType === 'shield' ? <ShieldIcon /> : <CheckIcon />}
        <h3 className="text-[#17324D] font-bold text-lg leading-snug pt-1">
          {item.question}
        </h3>
      </div>
      <p className="text-[#4A6178] text-base leading-relaxed border-t border-[rgba(0,0,0,0.06)] pt-4">
        {item.answer}
      </p>
    </div>
  )
}

export default function IntroManagementFAQ() {
  return (
    <section
      aria-labelledby="mgmt-faq-heading"
      className="bg-[#17324D] py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Section heading — white on dark background */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#5DD6B4] uppercase mb-3">
            للإدارة
          </p>
          <h2
            id="mgmt-faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-4"
          >
            أسئلة قد تدور في ذهن الإدارة
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            إجابات مباشرة على أبرز التساؤلات قبل مشاهدة النموذج.
          </p>
        </div>

        {/* FAQ cards — 2 columns on md+, single on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {introManagementFAQ.map((item) => (
            <FAQCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
