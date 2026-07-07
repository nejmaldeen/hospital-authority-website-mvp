'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { specialists } from '@/data/specialists'
import { buildRequestFormHref, getSpecialistDepartment } from '@/data/demoRequests'

const visibleSpecialists = specialists.filter(
  (s) => s.image !== null && s.imageStatus !== 'missing'
)

const SCROLL_BY = 260

function NavButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  disabled: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(0,0,0,0.10)] bg-white text-[#17324D] shadow-sm transition-all duration-150 hover:border-[#0E9F8C] hover:text-[#0E9F8C] hover:shadow-[0_2px_8px_rgba(14,159,140,0.15)] disabled:opacity-30 disabled:cursor-not-allowed motion-reduce:transition-none"
    >
      {children}
    </button>
  )
}

export default function SpecialistsPreviewSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateButtons = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    const maxScroll = scrollWidth - clientWidth
    if (maxScroll <= 0) { setCanPrev(false); setCanNext(false); return }
    // Normalize RTL scrollLeft: Firefox gives negative values, Chrome gives decreasing positive
    const scrolled = scrollLeft <= 0 ? -scrollLeft : maxScroll - scrollLeft
    setCanPrev(scrolled > 8)
    setCanNext(scrolled < maxScroll - 8)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateButtons()
    el.addEventListener('scroll', updateButtons, { passive: true })
    const ro = new ResizeObserver(updateButtons)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', updateButtons)
      ro.disconnect()
    }
  }, [updateButtons])

  // In RTL: negative left = forward (see more), positive left = backward (see earlier)
  const scrollPrev = () => scrollRef.current?.scrollBy({ left: SCROLL_BY, behavior: 'smooth' })
  const scrollNext = () => scrollRef.current?.scrollBy({ left: -SCROLL_BY, behavior: 'smooth' })

  return (
    <section
      id="specialists"
      aria-labelledby="specialists-preview-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row + nav buttons */}
        <div className="flex items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="text-right min-w-0">
            <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
              الكوادر الطبية
            </p>
            <h2
              id="specialists-preview-heading"
              className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
            >
              الأخصائيون
            </h2>
            <p className="mt-3 text-[#667085] text-base leading-relaxed">
              تعرّف على الأطباء والأخصائيين ضمن الكوادر الطبية في الهيئة.
            </p>
          </div>

          {/* Prev / Next controls */}
          <div className="flex items-center gap-2 shrink-0">
            <NavButton onClick={scrollPrev} disabled={!canPrev} label="السابق">
              {/* Right-pointing chevron — goes backward (to start) in RTL */}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavButton>
            <NavButton onClick={scrollNext} disabled={!canNext} label="التالي">
              {/* Left-pointing chevron — goes forward (see more) in RTL */}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M11 4l-5 5 5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </NavButton>
          </div>
        </div>

        {/* Horizontal scroll track */}
        <div
          ref={scrollRef}
          role="list"
          aria-label="قائمة الأخصائيين"
          className="flex gap-4 overflow-x-auto pb-3 [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
        >
          {visibleSpecialists.map((specialist) => {
            const requestFormHref = buildRequestFormHref({
              requestType: 'طلب موعد',
              department:  getSpecialistDepartment(specialist.specialty),
              note:        `أريد الاستفسار عن موعد مع ${specialist.name}.`,
            })
            return (
              <article
                key={specialist.slug}
                role="listitem"
                className={[
                  'group relative flex-none flex flex-col rounded-2xl bg-white overflow-hidden',
                  'w-[72vw] sm:w-52 lg:w-[220px] xl:w-56',
                  'border border-[rgba(0,0,0,0.06)]',
                  'shadow-[0_2px_8px_rgba(0,122,90,0.06)]',
                  'hover:shadow-[0_10px_28px_rgba(0,122,90,0.13)] hover:-translate-y-0.5',
                  'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
                ].join(' ')}
                style={{ scrollSnapAlign: 'start' }}
              >
                {/* Teal accent bar */}
                <div
                  className="h-[3px] bg-gradient-to-r from-[#0E9F8C] to-[#007A5A] shrink-0"
                  aria-hidden="true"
                />

                {/* Portrait photo area */}
                <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#edf7f4]">
                  <Image
                    src={specialist.image!}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 208px, 224px"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(23,50,77,0.22) 0%, transparent 100%)' }}
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.07)] pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                {/* Info — stretched link covers whole card */}
                <div className="p-4 text-right flex-1">
                  <p className="font-semibold text-[#17324D] text-sm leading-snug">
                    <Link
                      href={`/specialists/${specialist.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {specialist.name}
                    </Link>
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#0E9F8C]">
                    {specialist.specialty ?? 'ضمن الكادر الطبي'}
                  </p>
                </div>

                {/* CTA — sits above stretched link */}
                <div className="relative z-[1] border-t border-[rgba(0,0,0,0.06)] px-4 py-3">
                  <Link
                    href={requestFormHref}
                    className="text-xs font-semibold text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
                  >
                    استفسر عن موعد
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/specialists"
            className="inline-flex items-center gap-2 rounded-xl border border-[#007A5A] px-7 py-3 text-[#007A5A] font-medium text-base hover:bg-[#007A5A] hover:text-white transition-colors duration-200 motion-reduce:transition-none"
          >
            عرض جميع الأخصائيين
          </Link>
        </div>
      </div>
    </section>
  )
}
