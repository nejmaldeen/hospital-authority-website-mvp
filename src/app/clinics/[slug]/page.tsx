import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BreadcrumbNav from '@/components/ui/BreadcrumbNav'
import WhatsAppCTA from '@/components/ui/WhatsAppCTA'
import { clinics } from '@/data/clinics'
import { getClinicBySlug, getRelatedSpecialists } from '@/data/helpers'
import { buildWhatsAppUrl } from '@/data/whatsapp'
import { buildRequestFormHref, getClinicDepartment } from '@/data/demoRequests'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return clinics.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const clinic = getClinicBySlug(slug)
  if (!clinic) return { title: 'غير موجود — هيئة مستشفى مأرب العام' }
  return {
    title: `${clinic.name} — هيئة مستشفى مأرب العام`,
    description: `${clinic.description} — هيئة مستشفى مأرب العام`,
  }
}

export default async function ClinicDetailPage({ params }: Props) {
  const { slug } = await params
  const clinic = getClinicBySlug(slug)
  if (!clinic) notFound()

  const relatedSpecialists = getRelatedSpecialists(clinic.name)
  const whatsappHref = buildWhatsAppUrl(
    `السلام عليكم، أريد الاستفسار عن ${clinic.name}. شكراً لكم.`
  )
  const showImage =
    clinic.image !== null &&
    clinic.imageStatus !== 'missing' &&
    clinic.imageStatus !== 'icon'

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
                { label: 'العيادات', href: '/clinics' },
                { label: clinic.name },
              ]}
            />
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-snug">
              {clinic.name}
            </h1>
            <p className="mt-3 text-white/75 leading-relaxed max-w-xl">
              {clinic.description}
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
                  src={clinic.image!}
                  alt={clinic.name}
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
                  background: 'linear-gradient(160deg, #edf7f4 0%, #d0ede5 100%)',
                }}
                aria-hidden="true"
              >
                <svg width="64" height="64" viewBox="0 0 48 48" fill="none" className="text-[#0E9F8C]">
                  <rect x="4" y="12" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M24 20v12M18 26h12"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path d="M16 12V9a2 2 0 012-2h12a2 2 0 012 2v3" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            )}

            {/* Description */}
            <div className="rounded-xl border border-[rgba(0,0,0,0.07)] bg-[#F7FAF9] p-6 text-right mb-12">
              <p className="text-xs font-semibold text-[#0E9F8C] uppercase tracking-widest mb-3">
                عن العيادة
              </p>
              <p className="text-sm text-[#667085] leading-relaxed">{clinic.description}</p>
              <p className="mt-3 text-sm text-[#667085] leading-relaxed">
                تفاصيل العيادة غير متوفرة حاليًا، وسيتم تحديثها قريبًا.
              </p>
            </div>

            {/* Related specialists */}
            {relatedSpecialists.length > 0 && (
              <div className="mb-12 text-right">
                <p className="text-xs font-semibold text-[#0E9F8C] uppercase tracking-widest mb-4">
                  الأخصائيون المرتبطون
                </p>
                <div className="flex flex-col gap-3">
                  {relatedSpecialists.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/specialists/${s.slug}`}
                      className="flex items-center gap-3 rounded-xl border border-[rgba(0,0,0,0.07)] bg-white px-4 py-3 hover:border-[rgba(0,122,90,0.25)] hover:shadow-[0_2px_8px_rgba(0,122,90,0.07)] transition-all duration-150"
                    >
                      <div className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden bg-[#edf7f4] border border-[rgba(0,0,0,0.07)]">
                        {s.image ? (
                          <Image
                            src={s.image}
                            alt=""
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                              <circle cx="10" cy="7" r="3.5" stroke="#0E9F8C" strokeWidth="1.5" />
                              <path d="M3.5 18c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5" stroke="#0E9F8C" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                          </span>
                        )}
                      </div>

                      <p className="flex-1 text-sm font-medium text-[#17324D]">{s.name}</p>

                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="text-[#0E9F8C] shrink-0"
                      >
                        <path
                          d="M10 4l-4 4 4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp CTA */}
            <WhatsAppCTA
              href={whatsappHref}
              label="استفسر عن العيادة عبر واتساب"
              description="سيتم فتح واتساب برسالة جاهزة تتضمن اسم العيادة."
              variant="clinic"
              className="mb-4"
            />

            {/* Request form CTA */}
            <div className="mb-12">
              <Link
                href={buildRequestFormHref({
                  requestType: 'طلب موعد',
                  department:  getClinicDepartment(clinic.name),
                  note:        `أريد الاستفسار عن موعد في ${clinic.name}.`,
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
                طلب موعد / استفسار عبر النموذج
              </Link>
            </div>

            {/* Back */}
            <div className="pt-8 border-t border-[rgba(0,0,0,0.07)] flex justify-end">
              <Link
                href="/clinics"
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
                العودة إلى العيادات
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
