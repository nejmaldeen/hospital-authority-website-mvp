import Link from 'next/link'
import Image from 'next/image'
import type { FeaturedNewsItem } from '@/data/site'

function NewsImageFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)' }}
    >
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="36" height="28" rx="3" stroke="#0E9F8C" strokeWidth="2" />
        <path d="M4 18h36" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
        <path d="M13 26h18M13 32h12" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ar-YE', { year: 'numeric', month: 'long', day: 'numeric' })
}

const cardClass = [
  'group flex flex-col rounded-2xl bg-white overflow-hidden',
  'border border-[rgba(0,0,0,0.06)]',
  'shadow-[0_2px_8px_rgba(0,122,90,0.05)]',
  'hover:shadow-[0_8px_24px_rgba(0,122,90,0.11)] hover:-translate-y-0.5',
  'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
].join(' ')

function CardInner({ item }: { item: FeaturedNewsItem }) {
  const showImage = item.image !== null && item.imageStatus !== 'missing'
  return (
    <>
      {/* Image area */}
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#edf7f4]">
        {showImage ? (
          <>
            <Image
              src={item.image!}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={[
                'object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]',
                item.imageStatus === 'weak' ? 'opacity-80' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-12 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(23,50,77,0.15) 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </>
        ) : (
          <NewsImageFallback />
        )}
        <div
          className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 text-right">
        {item.date && (
          <time dateTime={item.date} className="text-xs text-[#0E9F8C] font-medium mb-2 block">
            {formatDate(item.date)}
          </time>
        )}
        <h3 className="font-semibold text-[#17324D] text-sm leading-relaxed line-clamp-3">
          {item.title}
        </h3>
        {item.excerpt && (
          <p className="mt-2 text-xs text-[#667085] leading-relaxed line-clamp-2">
            {item.excerpt}
          </p>
        )}
      </div>
    </>
  )
}

export default function NewsPreviewCard({ item, href }: { item: FeaturedNewsItem; href?: string }) {
  if (href) {
    return (
      <Link href={href} className={cardClass}>
        <CardInner item={item} />
      </Link>
    )
  }
  return (
    <article className={cardClass}>
      <CardInner item={item} />
    </article>
  )
}
