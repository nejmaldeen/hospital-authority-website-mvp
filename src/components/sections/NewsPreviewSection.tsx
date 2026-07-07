import Link from 'next/link'
import { featuredNews } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import NewsPreviewCard from '@/components/ui/NewsPreviewCard'

export default function NewsPreviewSection() {
  return (
    <section
      id="media"
      aria-labelledby="news-preview-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="news-preview-heading"
          eyebrow="الأخبار والأنشطة"
          title="المركز الإعلامي"
          subtitle="آخر الأخبار والأنشطة المنشورة عن الهيئة."
        />

        {/* 3 news cards: 1col mobile → 3col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featuredNews.map((item) => (
            <NewsPreviewCard key={item.id} item={item} href={`/media/${item.id}`} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/media"
            className="inline-flex items-center gap-2 rounded-xl border border-[#007A5A] px-7 py-3 text-[#007A5A] font-medium text-base hover:bg-[#007A5A] hover:text-white transition-colors duration-200 motion-reduce:transition-none"
          >
            عرض كل الأخبار
          </Link>
        </div>
      </div>
    </section>
  )
}
