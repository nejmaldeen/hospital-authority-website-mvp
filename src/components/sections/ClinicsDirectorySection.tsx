import { clinics } from '@/data/clinics'
import ClinicDirectoryCard from '@/components/ui/ClinicDirectoryCard'

export default function ClinicsDirectorySection() {
  return (
    <section
      aria-labelledby="clinics-section-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            العيادات الخارجية
          </p>
          <h2
            id="clinics-section-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            دليل العيادات
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            يضم المستشفى مجموعة من العيادات الخارجية المتخصصة لتقديم الرعاية الطبية للمرضى والمراجعين.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clinics.map((clinic) => (
            <ClinicDirectoryCard key={clinic.slug} clinic={clinic} />
          ))}
        </div>

      </div>
    </section>
  )
}
