import type { ReactNode } from 'react'
import type { AnyContactItem } from '@/data/contact'

interface Props {
  item: AnyContactItem
  icon: ReactNode
}

export default function ContactInfoCard({ item, icon }: Props) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white border border-[rgba(0,0,0,0.07)] p-6">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf7f4]"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="text-right min-w-0">
        <p className="text-xs font-semibold text-[#667085] uppercase tracking-wide mb-1">
          {item.label}
        </p>
        {item.verified ? (
          <p className="text-sm text-[#17324D] leading-relaxed">{item.value}</p>
        ) : (
          <p className="text-xs text-[#667085]/70 leading-relaxed italic">{item.note}</p>
        )}
      </div>
    </div>
  )
}
