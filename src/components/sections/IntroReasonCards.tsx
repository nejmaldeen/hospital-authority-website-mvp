import { introReasonCards, type IntroReasonCard } from '@/data/intro'

function HospitalImageIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="2" y="10" width="24" height="16" rx="2" fill="#EDF7F4" stroke="#007A5A" strokeWidth="1.5" />
      <rect x="10" y="16" width="8" height="10" rx="1" fill="#007A5A" opacity="0.3" />
      <rect x="6" y="2" width="16" height="10" rx="1.5" fill="#EDF7F4" stroke="#007A5A" strokeWidth="1.5" />
      <path d="M14 5v6M11 8h6" stroke="#007A5A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function AccessIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="11" fill="#EDF7F4" stroke="#007A5A" strokeWidth="1.5" />
      <circle cx="14" cy="10" r="3" fill="#007A5A" opacity="0.5" />
      <path d="M8 22c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#007A5A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function OrganizeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="3" fill="#EDF7F4" stroke="#007A5A" strokeWidth="1.5" />
      <path d="M8 10h12M8 14h8M8 18h10" stroke="#007A5A" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const icons = [HospitalImageIcon, AccessIcon, OrganizeIcon]

function ReasonCard({ card, index }: { card: IntroReasonCard; index: number }) {
  const Icon = icons[index] ?? HospitalImageIcon
  return (
    <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.07)] p-7 shadow-sm flex flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-[#F0FBF7] flex items-center justify-center shrink-0">
        <Icon />
      </div>
      <div>
        <h3 className="text-[#17324D] font-bold text-lg mb-2 leading-snug">
          {card.title}
        </h3>
        <p className="text-[#667085] text-base leading-relaxed">{card.text}</p>
      </div>
    </div>
  )
}

export default function IntroReasonCards() {
  return (
    <section
      aria-labelledby="reason-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            الهدف من الفكرة
          </p>
          <h2
            id="reason-heading"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug mb-4"
          >
            لماذا هذا التصور؟
          </h2>
          <p className="text-[#667085] text-base sm:text-lg max-w-2xl leading-relaxed">
            المستشفى له مكانة قوية على أرض الواقع، لكن الواجهة الرقمية يجب أن
            تعكس هذه القوة بشكل أوضح. الفكرة ليست تغيير شكل الموقع فقط، بل
            جعل الموقع بوابة عملية تساعد المراجع قبل وصوله للمستشفى.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {introReasonCards.map((card, i) => (
            <ReasonCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
