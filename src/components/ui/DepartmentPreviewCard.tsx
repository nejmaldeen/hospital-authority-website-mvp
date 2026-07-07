import Link from 'next/link'
import Image from 'next/image'
import type { DeptImageStatus } from '@/data/site'

interface DepartmentPreviewCardProps {
  nameAr: string
  descriptionAr: string
  image: string | null
  imageStatus: DeptImageStatus
  isEmergency?: boolean
  href?: string
}

function DeptPlaceholder() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #e8f4f0 0%, #c8ddd7 100%)' }}
    >
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="40" height="36" rx="4" stroke="#007A5A" strokeWidth="1.6" opacity="0.4" />
        <path d="M26 18v16M18 26h16" stroke="#007A5A" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function CardInner({
  nameAr,
  descriptionAr,
  image,
  imageStatus,
  isEmergency,
}: Omit<DepartmentPreviewCardProps, 'href'>) {
  return (
    <>
      {/* Image area */}
      <div className="relative h-48 bg-[#edf7f4] shrink-0 overflow-hidden">
        {imageStatus === 'missing' || !image ? (
          <DeptPlaceholder />
        ) : imageStatus === 'weak' ? (
          <>
            <Image
              src={image}
              alt=""
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(50vw - 32px), calc(33vw - 40px)"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(23,50,77,0.3) 0%, rgba(23,50,77,0.04) 50%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <>
            <Image
              src={image}
              alt=""
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(50vw - 32px), calc(33vw - 40px)"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(23,50,77,0.12) 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        )}

        <div
          className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col text-right">
        <h3
          className={[
            'font-semibold text-base leading-snug',
            isEmergency ? 'text-[#C83240]' : 'text-[#17324D]',
          ].join(' ')}
        >
          {nameAr}
        </h3>
        <p className="mt-1.5 text-sm text-[#667085] leading-relaxed line-clamp-2 flex-1">
          {descriptionAr}
        </p>
      </div>
    </>
  )
}

function cardClass(isEmergency: boolean) {
  return [
    'group flex flex-col rounded-2xl overflow-hidden bg-white',
    isEmergency
      ? 'border border-[rgba(200,50,64,0.25)] border-s-2 border-s-[#C83240]'
      : 'border border-[rgba(0,0,0,0.06)]',
    isEmergency
      ? 'shadow-[0_2px_8px_rgba(200,50,64,0.07)] hover:shadow-[0_8px_24px_rgba(200,50,64,0.13)]'
      : 'shadow-[0_2px_8px_rgba(0,122,90,0.05)] hover:shadow-[0_8px_24px_rgba(0,122,90,0.11)]',
    'hover:-translate-y-0.5 transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
  ].join(' ')
}

export default function DepartmentPreviewCard({
  nameAr,
  descriptionAr,
  image,
  imageStatus,
  isEmergency = false,
  href,
}: DepartmentPreviewCardProps) {
  const cls = cardClass(isEmergency)
  const inner = (
    <CardInner
      nameAr={nameAr}
      descriptionAr={descriptionAr}
      image={image}
      imageStatus={imageStatus}
      isEmergency={isEmergency}
    />
  )

  if (href) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    )
  }
  return (
    <article className={cls}>
      {inner}
    </article>
  )
}
