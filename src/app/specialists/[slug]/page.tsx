import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BreadcrumbNav from '@/components/ui/BreadcrumbNav'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import { specialists } from '@/data/specialists'
import { getSpecialistBySlug, getRelatedClinic } from '@/data/helpers'
import { buildWhatsAppUrl } from '@/data/whatsapp'
import { buildRequestFormHref, getSpecialistDepartment } from '@/data/demoRequests'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return specialists.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const specialist = getSpecialistBySlug(slug)
  if (!specialist) return { title: 'غير موجود — هيئة مستشفى مأرب العام' }
  return {
    title: `${specialist.name} — هيئة مستشفى مأرب العام`,
    description: specialist.specialty
      ? `${specialist.name} — ${specialist.specialty} في هيئة مستشفى مأرب العام`
      : `${specialist.name} — ضمن الكادر الطبي في هيئة مستشفى مأرب العام`,
  }
}

export default async function SpecialistDetailPage({ params }: Props) {
  const { slug } = await params
  const specialist = getSpecialistBySlug(slug)
  if (!specialist) notFound()

  const relatedClinic = getRelatedClinic(specialist.specialty)
  const showImage = specialist.image !== null && specialist.imageStatus !== 'missing'

  const whatsappMessage = (() => {
    const n = specialist.name
    const s = specialist.specialty
    const c = relatedClinic
    if (s && c) {
      const similar = s === c.name || c.name.includes(s) || s.includes(c.name)
      return similar
        ? `السلام عليكم، أريد الاستفسار عن موعد مع ${n} في ${c.name}. شكراً لكم.`
        : `السلام عليكم، أريد الاستفسار عن موعد مع ${n}، تخصص ${s}، في ${c.name}. شكراً لكم.`
    }
    if (s) return `السلام عليكم، أريد الاستفسار عن موعد مع ${n} في ${s}. شكراً لكم.`
    return `السلام عليكم، أريد الاستفسار عن موعد مع ${n} في هيئة مستشفى مأرب العام. شكراً لكم.`
  })()
  const whatsappHref = buildWhatsAppUrl(whatsappMessage)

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
                { label: 'الأخصائيون', href: '/specialists' },
                { label: specialist.name },
              ]}
            />
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-snug">
              {specialist.name}
            </h1>
            {specialist.specialty && (
              <p className="mt-3 text-white/75 text-lg">{specialist.specialty}</p>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="flex flex-col md:flex-row gap-10 md:gap-14">

              {/* Portrait */}
              <div
                className="relative mx-auto md:mx-0 w-56 sm:w-64 shrink-0 overflow-hidden rounded-2xl border border-[rgba(0,0,0,0.07)] shadow-[0_4px_24px_rgba(0,122,90,0.10)]"
                style={{ aspectRatio: '3/4' }}
              >
                <div
                  className="absolute top-0 inset-x-0 h-[3px] z-10"
                  style={{ background: 'linear-gradient(to left, #0E9F8C, #007A5A)' }}
                  aria-hidden="true"
                />
                {showImage ? (
                  <Image
                    src={specialist.image!}
                    alt={specialist.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 224px, 256px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-center gap-3"
                    style={{ background: 'linear-gradient(160deg, #e6f4f0 0%, #cce8df 100%)' }}
                    aria-hidden="true"
                  >
                    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                      <circle cx="28" cy="20" r="11" fill="#0E9F8C" fillOpacity="0.15" />
                      <circle cx="28" cy="20" r="9" stroke="#0E9F8C" strokeWidth="1.75" />
                      <path
                        d="M8 52c0-11.046 8.954-20 20-20s20 8.954 20 20"
                        stroke="#0E9F8C"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 text-right">
                <span className="inline-block text-xs font-semibold text-[#0E9F8C] bg-[#edf7f4] px-3 py-1 rounded-full mb-5">
                  {specialist.specialty ?? 'ضمن الكادر الطبي'}
                </span>

                <h2 className="text-xl sm:text-2xl font-bold text-[#17324D] leading-snug mb-6">
                  {specialist.name}
                </h2>

                {relatedClinic && (
                  <div className="flex items-center justify-end gap-2 mb-6">
                    <span className="text-sm text-[#667085]">العيادة المرتبطة:</span>
                    <Link
                      href={`/clinics/${relatedClinic.slug}`}
                      className="text-sm font-medium text-[#007A5A] hover:underline hover:text-[#0E9F8C] transition-colors"
                    >
                      {relatedClinic.name}
                    </Link>
                  </div>
                )}

                <div className="rounded-xl border border-[rgba(0,0,0,0.07)] bg-[#F7FAF9] p-5">
                  <p className="text-xs font-semibold text-[#0E9F8C] uppercase tracking-widest mb-3">
                    السيرة الذاتية
                  </p>
                  <p className="text-sm text-[#667085] leading-relaxed">
                    السيرة الذاتية التفصيلية غير متوفرة حاليًا.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <WhatsAppCTA
              href={whatsappHref}
              label="استفسر عن موعد مع الطبيب"
              description="سيتم فتح واتساب برسالة جاهزة تتضمن اسم الطبيب والتخصص."
              variant="specialist"
              className="mt-10 mb-4"
            />

            {/* Request form CTA */}
            <div className="mb-12">
              <Link
                href={buildRequestFormHref({
                  requestType: 'طلب موعد',
                  department:  getSpecialistDepartment(specialist.specialty),
                  note:        `أريد الاستفسار عن موعد مع ${specialist.name}.`,
                })}
                className={[
                  'flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl',
                  'border-2 border-[#17324D] text-[#17324D] font-semibold text-sm min-h-[44px]',
                  'hover:bg-[#17324D] hover:text-white',
                  'transition-all duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17324D] focus-visible:ring-offset-2',
                ].join(' ')}
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 10h8M6 13h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                استفسر عن موعد عبر النموذج
              </Link>
            </div>

            {/* Back */}
            <div className="mt-12 pt-8 border-t border-[rgba(0,0,0,0.07)] flex justify-end">
              <Link
                href="/specialists"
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
                العودة إلى الأخصائيين
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
