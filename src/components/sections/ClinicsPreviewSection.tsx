import Link from 'next/link'
import { featuredClinics } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import ClinicPreviewCard from '@/components/ui/ClinicPreviewCard'
import { buildRequestFormHref, getClinicDepartment } from '@/data/demoRequests'

export default function ClinicsPreviewSection() {
  return (
    <section
      id="clinics"
      aria-labelledby="clinics-preview-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="clinics-preview-heading"
          eyebrow="خدماتنا الطبية"
          title="العيادات الخارجية"
          subtitle="تعرّف على أبرز العيادات والتخصصات المتاحة للمراجعين."
        />

        {/* 6-card grid: 1col mobile → 2col tablet → 3col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredClinics.map((clinic) => (
            <ClinicPreviewCard
              key={clinic.id}
              nameAr={clinic.nameAr}
              image={clinic.image}
              isIcon={clinic.isIcon}
              detailHref={`/clinics/${clinic.id}`}
              requestFormHref={buildRequestFormHref({
                requestType: 'طلب موعد',
                department:  getClinicDepartment(clinic.nameAr),
                note:        `أريد الاستفسار عن موعد في ${clinic.nameAr}.`,
              })}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/clinics"
            className={[
              'inline-flex items-center gap-2 rounded-xl',
              'border border-[#007A5A] px-7 py-3',
              'text-[#007A5A] font-medium text-base',
              'hover:bg-[#007A5A] hover:text-white',
              'transition-colors duration-150',
            ].join(' ')}
          >
            عرض جميع العيادات
          </Link>
        </div>
      </div>
    </section>
  )
}
