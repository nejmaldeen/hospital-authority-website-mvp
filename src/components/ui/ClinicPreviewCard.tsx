import Link from 'next/link'
import Image from 'next/image'

interface ClinicPreviewCardProps {
  nameAr: string
  image: string | null
  isIcon: boolean
  detailHref?: string
  requestFormHref?: string
}

function ClinicPlaceholder() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)' }}
    >
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
        <circle
          cx="26"
          cy="26"
          r="22"
          stroke="#0E9F8C"
          strokeWidth="1.5"
          strokeDasharray="6 3"
          opacity="0.4"
        />
        <path d="M26 16v20M16 26h20" stroke="#007A5A" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    </div>
  )
}

const cardClass = [
  'group relative flex flex-col rounded-2xl overflow-hidden bg-white',
  'border border-[rgba(0,0,0,0.06)]',
  'shadow-[0_2px_8px_rgba(0,122,90,0.05)]',
  'hover:shadow-[0_8px_24px_rgba(0,122,90,0.11)] hover:-translate-y-0.5',
  'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
].join(' ')

export default function ClinicPreviewCard({
  nameAr,
  image,
  isIcon,
  detailHref,
  requestFormHref,
}: ClinicPreviewCardProps) {
  return (
    <article className={cardClass}>
      {/* Image area */}
      <div className="relative h-48 bg-[#edf7f4] shrink-0 overflow-hidden">
        {!image && <ClinicPlaceholder />}

        {image && !isIcon && (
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
              style={{ background: 'linear-gradient(to top, rgba(23,50,77,0.12) 0%, transparent 100%)' }}
              aria-hidden="true"
            />
          </>
        )}

        {image && isIcon && (
          <>
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)' }}
            />
            <div className="absolute inset-6">
              <Image
                src={image}
                alt=""
                fill
                className="object-contain"
                sizes="(max-width: 640px) calc(100vw - 72px), (max-width: 1024px) calc(50vw - 72px), calc(33vw - 80px)"
                aria-hidden="true"
              />
            </div>
          </>
        )}

        <div
          className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Clinic name — stretched link covers the whole card */}
      <div className="p-4 pt-3 text-right flex-1">
        <h3 className="font-semibold text-[#17324D] text-base leading-snug">
          {detailHref ? (
            <Link
              href={detailHref}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {nameAr}
            </Link>
          ) : (
            nameAr
          )}
        </h3>
      </div>

      {/* CTA — sits above the stretched link via z-index */}
      {requestFormHref && (
        <div className="relative z-[1] border-t border-[rgba(0,0,0,0.06)] px-4 py-3">
          <Link
            href={requestFormHref}
            className="text-xs font-semibold text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
          >
            طلب موعد / استفسار
          </Link>
        </div>
      )}
    </article>
  )
}
