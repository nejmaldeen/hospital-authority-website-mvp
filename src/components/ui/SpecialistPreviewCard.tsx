import Image from 'next/image'
import type { FeaturedSpecialist } from '@/data/site'

function AvatarFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{
        background: 'linear-gradient(160deg, #e6f4f0 0%, #cce8df 100%)',
      }}
      aria-hidden="true"
    >
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
        {/* Soft background circle */}
        <circle cx="36" cy="26" r="15" fill="#0E9F8C" fillOpacity="0.18" />
        <circle cx="36" cy="26" r="12" stroke="#0E9F8C" strokeWidth="2" />
        <path
          d="M13 64c0-12.703 10.297-23 23-23s23 10.297 23 23"
          stroke="#0E9F8C"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          fillOpacity="0.12"
        />
      </svg>
    </div>
  )
}

export default function SpecialistPreviewCard({
  specialist,
}: {
  specialist: FeaturedSpecialist
}) {
  const showImage =
    specialist.image !== null && specialist.imageStatus !== 'missing'

  return (
    <article
      className={[
        'group flex flex-col rounded-2xl bg-white overflow-hidden',
        'border border-[rgba(0,0,0,0.06)]',
        'shadow-[0_2px_8px_rgba(0,122,90,0.06)]',
        'hover:shadow-[0_10px_28px_rgba(0,122,90,0.13)] hover:-translate-y-0.5',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Teal accent line at top */}
      <div className="h-[3px] bg-gradient-to-r from-[#0E9F8C] to-[#007A5A] shrink-0" aria-hidden="true" />

      {/* Photo / avatar area — portrait aspect ratio for 9:16-style display */}
      <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#edf7f4]">
        {showImage ? (
          <>
            <Image
              src={specialist.image!}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={[
                'object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]',
                specialist.imageStatus === 'weak' ? 'opacity-80' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            {/* Bottom gradient for visual depth */}
            <div
              className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(23,50,77,0.22) 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <AvatarFallback />
        )}
        {/* Inner image outline */}
        <div
          className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Info */}
      <div className="p-4 text-right flex-1">
        <p className="font-semibold text-[#17324D] text-sm leading-snug">
          {specialist.name}
        </p>
        <p className="mt-1.5 text-xs font-medium text-[#0E9F8C]">
          {specialist.specialty ?? 'ضمن الكادر الطبي'}
        </p>
      </div>
    </article>
  )
}
