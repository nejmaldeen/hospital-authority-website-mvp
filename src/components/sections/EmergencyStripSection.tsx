import Link from 'next/link'
import { emergencyInfo } from '@/data/site'

function PulseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M1 10h4l2-5 3 9 3-6 2 2h4"
        stroke="#C83240"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function EmergencyStripSection() {
  return (
    <section
      id="emergency"
      aria-labelledby="emergency-strip-heading"
      className="bg-white border-y border-[rgba(0,0,0,0.07)] py-6 sm:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">

          {/* Accent border (RTL start = right side) + icon + text */}
          <div className="flex items-start gap-4 flex-1 border-s-4 border-[#C83240] ps-5">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff0f1] shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <PulseIcon />
            </span>
            <div>
              <h2
                id="emergency-strip-heading"
                className="text-base font-bold text-[#17324D] leading-snug"
              >
                {emergencyInfo.titleAr}
              </h2>
              <p className="mt-1 text-sm text-[#667085] leading-relaxed max-w-xl">
                {emergencyInfo.subtitleAr}
              </p>
            </div>
          </div>

          {/* CTA — outlined emergency red, not filled (calm not alarming) */}
          <Link
            href={emergencyInfo.ctaHref}
            className={[
              'inline-flex items-center gap-1.5 shrink-0 self-start sm:self-auto',
              'rounded-xl border border-[#C83240] px-5 py-2.5',
              'text-sm font-medium text-[#C83240]',
              'transition-colors duration-150 hover:bg-[#fff0f1] active:scale-[0.96]',
              'motion-reduce:transition-none',
            ].join(' ')}
          >
            {emergencyInfo.ctaLabel}
            {/* RTL forward arrow */}
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path
                d="M8.5 2.5L4.5 6.5l4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

        </div>
      </div>
    </section>
  )
}
