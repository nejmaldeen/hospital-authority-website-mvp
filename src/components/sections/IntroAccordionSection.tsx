'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ─── Data ──────────────────────────────────────────────────────────────────── */

const sections = [
  {
    num: '١',
    title: 'كيف بدأت الفكرة؟',
    summary: 'بدأت من تجربة واقعية لمراجع كان يبحث عن طريقة أوضح للوصول للخدمة قبل الذهاب للمستشفى.',
    details: [
      'البحث بدأ من حاجة بسيطة: معرفة أين نذهب وكيف نحجز أو نستفسر.',
      'وجدنا أن للمستشفى حضورًا رقميًا، وهذا مؤشر جيد.',
      'لكن رحلة المراجع لم تكن واضحة بما يكفي.',
      'من هنا ظهرت الفكرة: لماذا لا يكون هناك مسار رقمي أوضح قبل الوصول؟',
    ],
  },
  {
    num: '٢',
    title: 'ما المشكلة الأعمق؟',
    summary: 'المشكلة ليست في شكل الموقع فقط، بل في تشتت رحلة المراجع قبل وصوله للمستشفى.',
    details: [
      'المراجع لا يعرف دائمًا أين يذهب أو أي قسم يختار.',
      'الاستفسارات قد تتوزع بين واتساب واتصالات وتعليقات.',
      'الإدارة لا ترى كل الطلبات والاستفسارات كبيانات منظمة.',
      'هذا يسبب ضغطًا على الاستقبال ويؤثر على تجربة المراجع.',
    ],
  },
  {
    num: '٣',
    title: 'ما الحل المقترح؟',
    summary: 'مركز وصول ذكي يساعد المراجع على اختيار احتياجه، ويرتب الطلبات للإدارة.',
    details: [
      'صفحة بسيطة تبدأ بسؤال: ماذا تحتاج اليوم؟',
      'خيارات واضحة: دوام عيادات، طلب موعد، استفسار، شكوى، طوارئ.',
      'واتساب برسائل مصنفة بدل الرسائل العشوائية.',
      'لوحة متابعة للإدارة تعرض الطلبات والحالات والأقسام الأكثر طلبًا.',
    ],
  },
  {
    num: '٤',
    title: 'ماذا سنعرض الآن؟',
    summary: 'نموذج يوضح رحلة المراجع من الدخول حتى إرسال الطلب وظهوره للإدارة.',
    details: [
      'واجهة رسمية تعكس مكانة المستشفى.',
      'مركز وصول سريع للمراجع.',
      'نموذج طلب أو استفسار بسيط.',
      'لوحة متابعة توضح كيف تتحول الطلبات إلى بيانات قابلة للمتابعة.',
    ],
  },
] as const

/* ─── Arrow icon ────────────────────────────────────────────────────────────── */

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={[
        'shrink-0 transition-transform duration-200 motion-reduce:transition-none',
        open ? 'rotate-180' : 'rotate-0',
      ].join(' ')}
    >
      <path
        d="M4 6.5l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ─── Single accordion card ─────────────────────────────────────────────────── */

function AccordionCard({
  section,
  index,
  isOpen,
  onToggle,
}: {
  section: (typeof sections)[number]
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  const contentId = `intro-section-${index}`
  const buttonId = `intro-btn-${index}`

  return (
    <div
      className={[
        'rounded-xl border bg-white transition-colors duration-150',
        isOpen
          ? 'border-[#17324D] shadow-[0_4px_16px_rgba(23,50,77,0.10)]'
          : 'border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.04)]',
      ].join(' ')}
    >
      {/* Header button */}
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className="w-full text-right flex items-start gap-4 px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17324D] focus-visible:ring-inset rounded-xl"
      >
        {/* Number badge */}
        <span
          aria-hidden="true"
          className={[
            'mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
            isOpen
              ? 'bg-[#17324D] text-white'
              : 'bg-[#F0F4F8] text-[#17324D]',
          ].join(' ')}
        >
          {section.num}
        </span>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p
            className={[
              'font-bold text-base leading-snug',
              isOpen ? 'text-[#17324D]' : 'text-[#1E3A50]',
            ].join(' ')}
          >
            {section.title}
          </p>
          <p className="mt-1 text-sm text-[#667085] leading-relaxed">
            {section.summary}
          </p>
        </div>

        {/* Arrow */}
        <span
          className={[
            'mt-1 shrink-0',
            isOpen ? 'text-[#17324D]' : 'text-[#9CA3AF]',
          ].join(' ')}
        >
          <ChevronIcon open={isOpen} />
        </span>
      </button>

      {/* Collapsible body — grid trick for smooth height animation */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className={[
          'grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ].join(' ')}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pt-1 border-t border-[rgba(0,0,0,0.06)] mt-0">
            <ul className="space-y-3 pt-4">
              {section.details.map((detail, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-[#0E9F8C]"
                  />
                  <span className="text-sm text-[#374151] leading-relaxed">
                    {detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Main section ──────────────────────────────────────────────────────────── */

export default function IntroAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i))

  return (
    <section className="min-h-[calc(100vh-57px)] bg-[#F7FAF9] flex flex-col items-center justify-center py-14 sm:py-20 px-4">
      <div className="w-full max-w-xl mx-auto">

        {/* Page title */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            قبل عرض النموذج
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug">
            افهم الفكرة أولاً
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed max-w-sm mx-auto">
            أربع نقاط قصيرة توضح المشروع — اضغط على أي نقطة لقراءة التفاصيل.
          </p>
        </div>

        {/* Accordion cards */}
        <div className="flex flex-col gap-3">
          {sections.map((section, i) => (
            <AccordionCard
              key={section.num}
              section={section}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 bg-[#17324D] text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-[#1e4060] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17324D] focus-visible:ring-offset-2 shadow-[0_2px_12px_rgba(23,50,77,0.18)]"
          >
            عرض النموذج التجريبي
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              className="rotate-180 shrink-0"
            >
              <path
                d="M3.5 9h11M9.5 5l4 4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <p className="mt-3 text-xs text-[#9CA3AF]">
            سيفتح الموقع التجريبي — يمكن تصفحه بالكامل
          </p>
        </div>

      </div>
    </section>
  )
}
