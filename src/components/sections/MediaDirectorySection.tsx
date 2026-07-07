import { mediaItems } from '@/data/media'
import MediaDirectoryCard from '@/components/ui/MediaDirectoryCard'

export default function MediaDirectorySection() {
  return (
    <section
      aria-labelledby="media-dir-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            المركز الإعلامي
          </p>
          <h2
            id="media-dir-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            الأخبار والأنشطة
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            آخر الأخبار والأنشطة المنشورة عن هيئة مستشفى مأرب العام.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {mediaItems.map((item) => (
            <MediaDirectoryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Note about future news */}
        <p className="mt-10 text-center text-sm text-[#667085]">
          سيتم إضافة الأخبار والأنشطة الجديدة عند نشرها رسمياً.
        </p>

      </div>
    </section>
  )
}
