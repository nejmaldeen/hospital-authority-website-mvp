import Link from 'next/link'
import Image from 'next/image'
import type { MediaItem } from '@/data/media'

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

function NewsFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#edf7f4]">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="36" height="28" rx="3" stroke="#0E9F8C" strokeWidth="2" />
        <path d="M4 18h36" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
        <path d="M13 26h18M13 32h12" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export default function MediaDirectoryCard({ item }: { item: MediaItem }) {
  const showImage = item.image !== null && item.imageStatus !== 'missing'

  return (
    <Link
      href={`/media/${item.id}`}
      className={[
        'group flex flex-col rounded-2xl bg-white overflow-hidden',
        'border border-[rgba(0,0,0,0.07)]',
        'shadow-[0_2px_12px_rgba(0,0,0,0.04)]',
        'hover:shadow-[0_8px_24px_rgba(0,122,90,0.10)] hover:-translate-y-0.5',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Image area */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#edf7f4]">
        {showImage ? (
          <Image
            src={item.image!}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={[
              'object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]',
              item.imageStatus === 'weak' ? 'opacity-75' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ) : (
          <NewsFallback />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 text-right">
        {item.date && (
          <time dateTime={item.date} className="text-xs text-[#667085] mb-2 block">
            {formatDate(item.date)}
          </time>
        )}
        <h3 className="font-semibold text-[#17324D] text-sm leading-relaxed">{item.title}</h3>
      </div>
    </Link>
  )
}
