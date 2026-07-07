import { departments } from '@/data/departments'
import DepartmentDirectoryCard from '@/components/ui/DepartmentDirectoryCard'

export default function DepartmentsDirectorySection() {
  return (
    <section
      aria-labelledby="departments-section-title"
      className="py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section intro */}
        <div className="mb-10">
          <p className="text-sm font-medium text-[#0E9F8C] mb-2 tracking-wide">
            الأقسام الطبية
          </p>
          <h2
            id="departments-section-title"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            دليل الأقسام
          </h2>
          <p className="mt-3 max-w-2xl text-[#667085] leading-relaxed">
            يضم المستشفى أقساماً طبية متخصصة تعمل على تقديم الرعاية الصحية الشاملة للمرضى.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <DepartmentDirectoryCard key={dept.slug} department={dept} />
          ))}
        </div>

      </div>
    </section>
  )
}
