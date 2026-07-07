import Link from 'next/link'
import Image from 'next/image'
import type { Specialist } from '@/data/specialists'
import { buildRequestFormHref, getSpecialistDepartment } from '@/data/demoRequests'

const AVATAR_COLORS = [
  { bgFrom: '#dff0ea', bgTo: '#c8e6dc', stroke: '#007A5A' },
  { bgFrom: '#dde7f0', bgTo: '#c8d8e8', stroke: '#17324D' },
  { bgFrom: '#d9f2ee', bgTo: '#bce8e2', stroke: '#0E9F8C' },
] as const

function avatarColorIndex(slug: string): number {
  return (slug.charCodeAt(0) + (slug.charCodeAt(slug.length - 1) || 0)) % 3
}

function nameInitial(name: string): string {
  const cleaned = name.replace(/^(د\/\s*|أ\.?د\.?\s*|د\s+)/u, '').trim()
  return cleaned.charAt(0) || name.charAt(0)
}

function AvatarInitials({ slug, name }: { slug: string; name: string }) {
  const { bgFrom, bgTo, stroke } = AVATAR_COLORS[avatarColorIndex(slug)]
  return (
    <div
      className="flex h-full w-full items-center justify-center flex-col gap-3"
      style={{ background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)` }}
      aria-hidden="true"
    >
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="15" r="9" fill={stroke} fillOpacity="0.15" />
        <circle cx="22" cy="15" r="7.5" stroke={stroke} strokeWidth="1.75" />
        <path
          d="M6 40c0-8.837 7.163-16 16-16s16 7.163 16 16"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-3xl font-bold leading-none select-none" style={{ color: stroke }}>
        {nameInitial(name)}
      </span>
    </div>
  )
}

export default function SpecialistDirectoryCard({ specialist }: { specialist: Specialist }) {
  const showImage = specialist.image !== null && specialist.imageStatus !== 'missing'
  const requestFormHref = buildRequestFormHref({
    requestType: 'طلب موعد',
    department:  getSpecialistDepartment(specialist.specialty),
    note:        `أريد الاستفسار عن موعد مع ${specialist.name}.`,
  })

  return (
    <article
      className={[
        'group relative flex flex-col rounded-2xl bg-white overflow-hidden',
        'border border-[rgba(0,0,0,0.06)]',
        'shadow-[0_2px_6px_rgba(0,122,90,0.05)]',
        'hover:shadow-[0_10px_28px_rgba(0,122,90,0.12)] hover:-translate-y-0.5',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Teal accent gradient at top */}
      <div
        className="h-[3px] shrink-0"
        style={{ background: 'linear-gradient(to left, #0E9F8C, #007A5A)' }}
        aria-hidden="true"
      />

      {/* Photo / avatar area */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#edf7f4]">
        {showImage ? (
          <>
            <Image
              src={specialist.image!}
              alt={`صورة ${specialist.name}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className={[
                'object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]',
                specialist.imageStatus === 'weak' ? 'opacity-80' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(23,50,77,0.2) 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <AvatarInitials slug={specialist.slug} name={specialist.name} />
        )}
        <div
          className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Info — name has stretched link covering the whole card */}
      <div className="p-4 text-right flex-1">
        <p className="font-semibold text-[#17324D] text-sm leading-snug">
          <Link
            href={`/specialists/${specialist.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {specialist.name}
          </Link>
        </p>
        <p className="mt-1.5 text-xs font-medium text-[#0E9F8C]">
          {specialist.specialty ?? 'ضمن الكادر الطبي'}
        </p>
      </div>

      {/* CTA footer — sits above stretched link */}
      <div className="relative z-[1] border-t border-[rgba(0,0,0,0.06)] px-4 py-3">
        <Link
          href={requestFormHref}
          className="text-xs font-semibold text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
        >
          استفسر عن موعد
        </Link>
      </div>
    </article>
  )
}
