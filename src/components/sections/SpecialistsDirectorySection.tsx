import { specialists } from '@/data/specialists'
import SpecialistDirectoryCard from '@/components/ui/SpecialistDirectoryCard'

export default function SpecialistsDirectorySection() {
  return (
    <section
      aria-labelledby="specialists-dir-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            الأخصائيون
          </p>
          <h2
            id="specialists-dir-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            دليل الأخصائيين
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            قائمة بالأطباء والأخصائيين المتاحين ضمن البيانات الموثقة.
          </p>
        </div>

        {/* Grid: 1col → 2col → 3col → 4col */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {specialists.map((specialist) => (
            <SpecialistDirectoryCard key={specialist.slug} specialist={specialist} />
          ))}
        </div>

      </div>
    </section>
  )
}
