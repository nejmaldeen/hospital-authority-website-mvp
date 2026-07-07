interface PricingCardProps {
  title: string
  price: string
  pricePrefix?: string
  description: string
  suitableFor: string
  includes: string[]
  excludes: string[]
  ctaLabel: string
  ctaHref: string
  isHighlighted?: boolean
  badge?: string
  expectedResult: string
  recommendationReason?: string
  importantNote?: string
  animationDelay?: string
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-[3px]"
    >
      <circle cx="8" cy="8" r="8" fill="#EDF7F4" />
      <path
        d="M5 8.5l2 2 4-4"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-[3px]"
    >
      <circle cx="8" cy="8" r="8" fill="#F3F4F6" />
      <path
        d="M5 8h6"
        stroke="#9CA3AF"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path
        d="M5 1l1.12 2.27 2.5.36-1.81 1.76.43 2.49L5 6.75 2.76 7.88l.43-2.49L1.38 3.63l2.5-.36L5 1z"
        fill="#007A5A"
      />
    </svg>
  )
}

export default function PricingCard({
  title,
  price,
  pricePrefix,
  description,
  suitableFor,
  includes,
  excludes,
  ctaLabel,
  ctaHref,
  isHighlighted = false,
  badge,
  expectedResult,
  recommendationReason,
  importantNote,
  animationDelay = '',
}: PricingCardProps) {
  return (
    <div
      className={[
        'animate-fade-in-up relative flex flex-col rounded-xl h-full',
        animationDelay,
        isHighlighted
          ? 'bg-white border-2 border-[#17324D] shadow-[0_12px_40px_rgba(23,50,77,0.14)]'
          : 'bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_2px_8px_rgba(0,0,0,0.04)]',
      ].join(' ')}
    >
      {/* Top accent line */}
      <div
        className={[
          'h-1 w-full rounded-t-xl',
          isHighlighted ? 'bg-[#17324D]' : 'bg-[rgba(0,0,0,0.05)]',
        ].join(' ')}
      />

      <div className="flex flex-col flex-1 p-6 sm:p-7">
        {/* Badge */}
        {badge && (
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF7F4] text-[#007A5A] text-xs font-semibold tracking-wide">
              <StarIcon />
              {badge}
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-[17px] font-bold text-[#17324D] leading-snug">{title}</h3>

        {/* Price */}
        <div className="mt-4 mb-1">
          {pricePrefix && (
            <span className="block text-xs text-[#667085] mb-1">{pricePrefix}</span>
          )}
          <span className="text-base font-medium text-[#667085] leading-snug">
            {price}
          </span>
        </div>

        {/* Description */}
        <p className="mt-3 text-sm text-[#667085] leading-relaxed">{description}</p>

        {/* Suitable for */}
        <div className="mt-4 p-3 rounded-lg bg-[#F7FAF9] border border-[rgba(0,0,0,0.06)]">
          <p className="text-[11px] font-semibold text-[#0E9F8C] uppercase tracking-wider mb-1">
            مناسبة لـ
          </p>
          <p className="text-sm text-[#17324D] leading-relaxed">{suitableFor}</p>
        </div>

        {/* Divider */}
        <div className="mt-5 mb-4 border-t border-[rgba(0,0,0,0.06)]" />

        {/* Includes */}
        <div className="mb-5">
          <p className="text-[11px] font-semibold text-[#007A5A] uppercase tracking-wider mb-3">
            يشمل
          </p>
          <ul className="space-y-2.5">
            {includes.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#17324D] leading-relaxed">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Excludes */}
        {excludes.length > 0 && (
          <div className="mb-5">
            <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">
              لا يشمل
            </p>
            <ul className="space-y-2.5">
              {excludes.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#667085] leading-relaxed">
                  <MinusIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Expected result */}
        <div className="mb-4 border-t border-[rgba(0,0,0,0.06)] pt-4">
          <p className="text-[11px] font-semibold text-[#667085] uppercase tracking-wider mb-1.5">
            النتيجة المتوقعة
          </p>
          <p className="text-sm text-[#17324D] leading-relaxed font-medium">{expectedResult}</p>
        </div>

        {/* Recommendation reason (highlighted card only) */}
        {recommendationReason && (
          <div className="mb-4 p-3 rounded-lg bg-[#EDF7F4] border border-[rgba(0,122,90,0.12)]">
            <p className="text-sm text-[#007A5A] leading-relaxed">{recommendationReason}</p>
          </div>
        )}

        {/* Important note */}
        {importantNote && (
          <div className="mb-4 p-3 rounded-lg bg-[#FFF8ED] border border-[rgba(0,0,0,0.06)]">
            <p className="text-[11px] font-semibold text-[#92600A] uppercase tracking-wider mb-1">
              ملاحظة
            </p>
            <p className="text-sm text-[#92600A] leading-relaxed">{importantNote}</p>
          </div>
        )}

        {/* Spacer pushes button to bottom */}
        <div className="flex-1" />

        {/* CTA Button */}
        <a
          href={ctaHref}
          className={[
            'mt-5 block w-full text-center px-5 py-3 rounded-lg font-semibold text-sm',
            'transition-all duration-150 active:scale-[0.98]',
            isHighlighted
              ? 'bg-[#17324D] text-white hover:bg-[#1e4060] shadow-[0_2px_8px_rgba(23,50,77,0.18)]'
              : 'bg-[#F7FAF9] text-[#17324D] border border-[rgba(23,50,77,0.18)] hover:bg-[#EDF7F4] hover:border-[#007A5A] hover:text-[#007A5A]',
          ].join(' ')}
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}
