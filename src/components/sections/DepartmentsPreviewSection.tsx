import Link from 'next/link'
import { featuredDepartments } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import DepartmentPreviewCard from '@/components/ui/DepartmentPreviewCard'

export default function DepartmentsPreviewSection() {
  return (
    <section
      id="departments"
      aria-labelledby="departments-preview-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="departments-preview-heading"
          eyebrow="التخصصات"
          title="الأقسام الطبية"
          subtitle="تعرّف على أبرز الأقسام والخدمات الطبية المتاحة في الهيئة."
        />

        {/* 6-card grid: 1col mobile → 2col tablet → 3col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredDepartments.map((dept) => (
            <DepartmentPreviewCard
              key={dept.slug}
              nameAr={dept.nameAr}
              descriptionAr={dept.descriptionAr}
              image={dept.image}
              imageStatus={dept.imageStatus}
              isEmergency={dept.isEmergency}
              href={`/departments/${dept.slug}`}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/departments"
            className={[
              'inline-flex items-center gap-2 rounded-xl',
              'border border-[#007A5A] px-7 py-3',
              'text-[#007A5A] font-medium text-base',
              'hover:bg-[#007A5A] hover:text-white',
              'transition-colors duration-150',
            ].join(' ')}
          >
            عرض جميع الأقسام
          </Link>
        </div>
      </div>
    </section>
  )
}
