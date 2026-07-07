import type { ReactNode } from 'react'
import type { EService } from '@/data/eServices'

function StatusBadge({ status }: { status: EService['status'] }) {
  if (status === 'available') return null
  if (status === 'info') {
    return (
      <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-[#d9f2ee] text-[#0E9F8C]">
        معلومات
      </span>
    )
  }
  return (
    <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-[#F7FAF9] border border-[rgba(0,0,0,0.08)] text-[#667085]">
      قريباً
    </span>
  )
}

interface Props {
  service: EService
  icon: ReactNode
}

export default function EServiceDirectoryCard({ service, icon }: Props) {
  return (
    <article className="flex flex-col rounded-2xl bg-white border border-[rgba(0,0,0,0.07)] p-6 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-shadow duration-200 motion-reduce:transition-none">
      {/* Icon row with status badge */}
      <div className="flex items-start justify-between mb-4">
        <span
          className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf7f4] shrink-0"
          aria-hidden="true"
        >
          {icon}
        </span>
        <StatusBadge status={service.status} />
      </div>

      <h3 className="font-semibold text-base text-[#17324D] leading-snug mb-2">
        {service.title}
      </h3>

      <p className="text-sm text-[#667085] leading-relaxed flex-1">
        {service.description}
      </p>

      {service.status !== 'available' && (
        <p className="mt-4 text-xs text-[#667085]/70 leading-relaxed border-t border-[rgba(0,0,0,0.05)] pt-3">
          سيتم تحديث هذه الخدمة عند توفرها رسمياً.
        </p>
      )}
    </article>
  )
}
