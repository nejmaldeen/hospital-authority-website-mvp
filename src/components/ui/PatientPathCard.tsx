import Link from 'next/link'
import type { ReactNode } from 'react'

interface PatientPathCardProps {
  titleAr: string
  descriptionAr: string
  ctaLabel: string
  ctaHref: string
  isEmergency?: boolean
  icon: ReactNode
}

export default function PatientPathCard({
  titleAr,
  descriptionAr,
  ctaLabel,
  ctaHref,
  isEmergency = false,
  icon,
}: PatientPathCardProps) {
  return (
    <div
      className={[
        'flex flex-col rounded-2xl bg-white p-6',
        isEmergency
          ? 'border border-[rgba(200,50,64,0.2)] shadow-[0_2px_8px_rgba(200,50,64,0.06)] hover:shadow-[0_8px_24px_rgba(200,50,64,0.12)]'
          : 'border border-[rgba(0,0,0,0.06)] shadow-[0_2px_8px_rgba(0,122,90,0.05)] hover:shadow-[0_8px_24px_rgba(0,122,90,0.11)]',
        'hover:-translate-y-0.5 active:scale-[0.98]',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Icon badge */}
      <span
        className={[
          'inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 shrink-0',
          isEmergency ? 'bg-[#fff0f1]' : 'bg-[#edf7f4]',
        ].join(' ')}
        aria-hidden="true"
      >
        {icon}
      </span>

      {/* Title */}
      <h3
        className={[
          'font-bold text-lg leading-snug mb-2',
          isEmergency ? 'text-[#C83240]' : 'text-[#17324D]',
        ].join(' ')}
      >
        {titleAr}
      </h3>

      {/* Description */}
      <p className="text-[#667085] text-sm leading-relaxed flex-1 mb-5">
        {descriptionAr}
      </p>

      {/* CTA */}
      <Link
        href={ctaHref}
        className={[
          'inline-flex items-center gap-1.5 font-medium text-sm',
          'transition-colors duration-150',
          isEmergency
            ? 'text-[#C83240] hover:text-[#a8202d]'
            : 'text-[#007A5A] hover:text-[#005c42]',
        ].join(' ')}
      >
        {ctaLabel}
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
    </div>
  )
}
