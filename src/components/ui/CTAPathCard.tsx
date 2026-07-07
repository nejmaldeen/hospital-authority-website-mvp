import Link from 'next/link'
import type { ReactNode } from 'react'

interface CTAPathCardProps {
  title: string
  description: string
  href: string
  icon: ReactNode
  isEmergency?: boolean
}

export default function CTAPathCard({
  title,
  description,
  href,
  icon,
  isEmergency = false,
}: CTAPathCardProps) {
  return (
    <Link
      href={href}
      className={[
        'group flex items-start gap-4 rounded-2xl bg-white p-5',
        'shadow-[0_4px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.11)]',
        'hover:-translate-y-1 active:scale-[0.96]',
        'transition-[transform,box-shadow] duration-200',
        isEmergency ? 'border-s-4 border-[#C83240]' : '',
      ].filter(Boolean).join(' ')}
    >
      {/* Icon container — appears on RIGHT in RTL flex */}
      <span
        className={[
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
          isEmergency ? 'bg-[#fff0f1]' : 'bg-[#edf7f4]',
        ].join(' ')}
        aria-hidden="true"
      >
        {icon}
      </span>

      {/* Text block */}
      <span className="flex-1 min-w-0">
        <span className="flex items-center gap-2 mb-1">
          {isEmergency && (
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#C83240]"
              aria-hidden="true"
            />
          )}
          <span className="block font-semibold text-[#17324D] text-base leading-snug">
            {title}
          </span>
        </span>
        <span className="block text-sm text-[#667085] leading-relaxed">
          {description}
        </span>
      </span>

      {/* RTL forward arrow — points LEFT (RTL direction of navigation) */}
      <span
        className="mt-0.5 shrink-0 text-[#9aa5b1] group-hover:text-[#007A5A] group-hover:-translate-x-1 transition-[color,transform] duration-200"
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M10 3.5L5.5 8l4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  )
}
