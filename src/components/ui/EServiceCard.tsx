import Link from 'next/link'
import type { ReactNode } from 'react'
import type { EServiceStatus } from '@/data/site'

interface EServiceCardProps {
  title: string
  description: string
  cta: string
  href: string | null
  status: EServiceStatus
  icon: ReactNode
}

export default function EServiceCard({
  title,
  description,
  cta,
  href,
  status,
  icon,
}: EServiceCardProps) {
  const isActive = status === 'available' && href !== null

  return (
    <div
      className={[
        'flex flex-col rounded-2xl bg-white p-6',
        'border border-[rgba(0,0,0,0.08)]',
        'hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(0,0,0,0.09)]',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Icon */}
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf7f4] mb-4 shrink-0"
        aria-hidden="true"
      >
        {icon}
      </span>

      <h3 className="font-semibold text-lg text-[#17324D] leading-snug mb-2">
        {title}
      </h3>

      <p className="text-[#667085] text-sm leading-relaxed flex-1 mb-5">
        {description}
      </p>

      {isActive ? (
        <Link
          href={href!}
          className="inline-flex items-center gap-1.5 font-medium text-sm text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
        >
          {cta}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M9 3L5 7l4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      ) : (
        <span
          role="button"
          aria-disabled="true"
          className="inline-flex items-center gap-2 text-sm text-[#667085] opacity-60 cursor-default select-none"
        >
          {cta}
          <span className="text-xs bg-[#F7FAF9] border border-[rgba(0,0,0,0.08)] text-[#667085] px-2 py-0.5 rounded-full font-normal">
            قريباً
          </span>
        </span>
      )}
    </div>
  )
}
