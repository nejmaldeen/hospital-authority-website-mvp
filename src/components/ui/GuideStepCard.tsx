import type { ReactNode } from 'react'

interface GuideStepCardProps {
  step: number
  title: string
  description: string
  icon: ReactNode
}

export default function GuideStepCard({
  step,
  title,
  description,
  icon,
}: GuideStepCardProps) {
  return (
    <div
      className={[
        'flex flex-col rounded-2xl bg-white p-6',
        'border border-[rgba(0,0,0,0.06)]',
        'shadow-[0_2px_8px_rgba(0,122,90,0.05)]',
        'hover:shadow-[0_6px_20px_rgba(0,122,90,0.10)]',
        'transition-shadow duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Icon container with step number overlay */}
      <div className="relative inline-flex mb-4 self-start">
        <span
          className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf7f4] shrink-0"
          aria-hidden="true"
        >
          {icon}
        </span>
        {/* Step number badge — positioned at top-start corner */}
        <span
          className="absolute -top-2 -end-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0E9F8C] text-white text-[10px] font-bold ring-2 ring-white"
          aria-hidden="true"
        >
          {step}
        </span>
      </div>

      <h3 className="font-semibold text-lg text-[#17324D] leading-snug mb-2">
        {title}
      </h3>

      <p className="text-[#667085] text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}
