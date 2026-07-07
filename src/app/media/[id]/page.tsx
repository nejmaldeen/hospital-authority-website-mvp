import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BreadcrumbNav from '@/components/ui/BreadcrumbNav'
import { mediaItems } from '@/data/media'
import { getMediaItemById } from '@/data/helpers'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return mediaItems.map((m) => ({ id: m.id }))
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ar-YE', { year: 'numeric', month: 'long', day: 'numeric' })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const item = getMediaItemById(id)
  if (!item) return { title: 'غير موجود — هيئة مستشفى مأرب العام' }
  return {
    title: `${item.title} — هيئة مستشفى مأرب العام`,
    description: item.title,
  }
}

export default async function MediaDetailPage({ params }: Props) {
  const { id } = await params
  const item = getMediaItemById(id)
  if (!item) notFound()

  const showImage = item.image !== null && item.imageStatus !== 'missing'

  return (
    <>
      <Header />
      <main>
        {/* Banner */}
        <div
          className="pt-[72px]"
          style={{
            background: 'linear-gradient(135deg, #17324D 0%, #1e4060 60%, #0E9F8C 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <BreadcrumbNav
              items={[
                { label: 'الرئيسية', href: '/' },
                { label: 'المركز الإعلامي', href: '/media' },
                { label: 'خبر' },
              ]}
            />
            {item.date && (
              <time dateTime={item.date} className="inline-block text-sm text-white/60 mb-3">
                {formatDate(item.date)}
              </time>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug max-w-3xl">
              {item.title}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Image or placeholder */}
            {showImage ? (
              <div
                className="relative w-full overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.07)] shadow-[0_4px_24px_rgba(0,122,90,0.08)] mb-10"
                style={{ aspectRatio: '16/9' }}
              >
                <Image
                  src={item.image!}
                  alt={item.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 768px"
                  className={[
                    'object-cover object-center',
                    item.imageStatus === 'weak' ? 'opacity-80' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center w-full rounded-2xl mb-10"
                style={{
                  aspectRatio: '16/9',
                  background: 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)',
                }}
                aria-hidden="true"
              >
                <svg width="64" height="64" viewBox="0 0 44 44" fill="none">
                  <rect x="4" y="8" width="36" height="28" rx="3" stroke="#0E9F8C" strokeWidth="2" />
                  <path d="M4 18h36" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
                  <path d="M13 26h18M13 32h12" stroke="#0E9F8C" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            )}

            {/* Date + title */}
            <div className="text-right mb-8">
              {item.date && (
                <time dateTime={item.date} className="text-xs font-medium text-[#0E9F8C] mb-3 block">
                  {formatDate(item.date)}
                </time>
              )}
              <h2 className="text-xl font-bold text-[#17324D] leading-snug">{item.title}</h2>
            </div>

            {/* Content placeholder */}
            <div className="rounded-xl border border-[rgba(0,0,0,0.07)] bg-[#F7FAF9] p-6 text-right mb-10">
              <p className="text-xs font-semibold text-[#0E9F8C] uppercase tracking-widest mb-3">
                تفاصيل الخبر
              </p>
              <p className="text-sm text-[#667085] leading-relaxed">
                المحتوى التفصيلي لهذا الخبر غير متوفر حاليًا. سيتم إضافة المزيد من التفاصيل عند
                توفرها رسمياً.
              </p>
            </div>

            {/* Back */}
            <div className="pt-8 border-t border-[rgba(0,0,0,0.07)] flex justify-end">
              <Link
                href="/media"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#667085] hover:text-[#17324D] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                العودة إلى المركز الإعلامي
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
