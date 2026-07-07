import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BreadcrumbNav from '@/components/ui/BreadcrumbNav'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import { departments } from '@/data/departments'
import { getDepartmentBySlug } from '@/data/helpers'
import { buildWhatsAppUrl } from '@/data/whatsapp'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const dept = getDepartmentBySlug(slug)
  if (!dept) return { title: 'غير موجود — هيئة مستشفى مأرب العام' }
  return {
    title: `${dept.name} — هيئة مستشفى مأرب العام`,
    description: `${dept.description} — هيئة مستشفى مأرب العام`,
  }
}

export default async function DepartmentDetailPage({ params }: Props) {
  const { slug } = await params
  const dept = getDepartmentBySlug(slug)
  if (!dept) notFound()

  const showImage = dept.image !== null && dept.imageStatus !== 'missing'
  const whatsappHref = buildWhatsAppUrl(
    `السلام عليكم، أريد الاستفسار عن ${dept.name}. شكراً لكم.`
  )

  return (
    <>
      <Header />
      <main>
        {/* Banner */}
        <div
          className="pt-[72px]"
          style={{
            background: dept.isEmergency
              ? 'linear-gradient(135deg, #17324D 0%, #2c1820 60%, #C83240 100%)'
              : 'linear-gradient(135deg, #17324D 0%, #1e4060 60%, #0E9F8C 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <BreadcrumbNav
              items={[
                { label: 'الرئيسية', href: '/' },
                { label: 'الأقسام', href: '/departments' },
                { label: dept.name },
              ]}
            />
            {dept.isEmergency && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 bg-[rgba(200,50,64,0.4)] border border-[rgba(200,50,64,0.5)] px-3 py-1 rounded-full mb-3">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" aria-hidden="true" />
                متاح على مدار الساعة
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-snug">
              {dept.name}
            </h1>
            <p className="mt-3 text-white/75 leading-relaxed max-w-xl">
              {dept.description}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Image or placeholder */}
            {showImage ? (
              <div
                className="relative w-full overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.07)] shadow-[0_4px_24px_rgba(0,122,90,0.08)] mb-12"
                style={{ aspectRatio: '16/9' }}
              >
                <Image
                  src={dept.image!}
                  alt={dept.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 896px"
                  className="object-cover object-center"
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center w-full rounded-2xl mb-12"
                style={{
                  aspectRatio: '16/9',
                  background: dept.isEmergency
                    ? 'linear-gradient(160deg, #faeaea 0%, #f0d0d4 100%)'
                    : 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)',
                }}
                aria-hidden="true"
              >
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 48 48"
                  fill="none"
                  className={dept.isEmergency ? 'text-[#C83240]' : 'text-[#0E9F8C]'}
                >
                  <rect x="6" y="10" width="36" height="30" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M16 10V7a2 2 0 012-2h12a2 2 0 012 2v3" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M24 20v8M20 24h8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            {/* Description */}
            <div
              className={[
                'rounded-xl border bg-[#F7FAF9] p-6 text-right mb-12',
                dept.isEmergency
                  ? 'border-[rgba(200,50,64,0.15)]'
                  : 'border-[rgba(0,0,0,0.07)]',
              ].join(' ')}
            >
              <p
                className={[
                  'text-xs font-semibold uppercase tracking-widest mb-3',
                  dept.isEmergency ? 'text-[#C83240]' : 'text-[#0E9F8C]',
                ].join(' ')}
              >
                عن القسم
              </p>
              <p className="text-sm text-[#667085] leading-relaxed">{dept.description}</p>
              <p className="mt-3 text-sm text-[#667085] leading-relaxed">
                تفاصيل القسم غير متوفرة حاليًا، وسيتم تحديثها قريبًا.
              </p>
            </div>

            {/* Emergency safety note */}
            {dept.isEmergency && (
              <div className="mb-6 rounded-xl border border-[rgba(200,50,64,0.2)] bg-[#fdf3f4] p-4 text-right">
                <p className="text-sm text-[#C83240] leading-relaxed font-medium">
                  للحالات الطارئة، يُنصح بالتوجه مباشرة إلى قسم الطوارئ في المستشفى.
                </p>
              </div>
            )}

            {/* WhatsApp CTA */}
            <WhatsAppCTA
              href={whatsappHref}
              label="استفسر عن القسم عبر واتساب"
              description="سيتم فتح واتساب برسالة جاهزة تتضمن اسم القسم."
              variant="department"
              className="mb-12"
            />

            {/* Back */}
            <div className="pt-8 border-t border-[rgba(0,0,0,0.07)] flex justify-end">
              <Link
                href="/departments"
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
                العودة إلى الأقسام
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
