import type { ReactNode } from 'react'

interface Props {
  label: string
  children: ReactNode
  variant?: 'default' | 'accent'
}

export default function AboutInfoCard({ label, children, variant = 'default' }: Props) {
  return (
    <div
      className={[
        'rounded-2xl p-6 text-right',
        variant === 'accent'
          ? 'bg-[#edf7f4] border border-[rgba(14,159,140,0.15)]'
          : 'bg-white border border-[rgba(0,0,0,0.07)]',
      ].join(' ')}
    >
      <p className="text-xs font-semibold text-[#0E9F8C] uppercase tracking-wide mb-3">
        {label}
      </p>
      <div className="text-sm text-[#17324D] leading-relaxed">{children}</div>
    </div>
  )
}
