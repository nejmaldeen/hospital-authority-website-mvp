import SectionHeader from '@/components/ui/SectionHeader'
import PricingCard from '@/components/ui/PricingCard'

/* ─── Package data ─────────────────────────────────────────────────────────── */

const packages = [
  {
    id: 'basic',
    title: 'الحضور الرسمي الأساسي',
    price: '2,500 ريال سعودي',
    description: 'موقع تعريفي رسمي فقط بدون أي أنظمة.',
    suitableFor: 'مستشفى يحتاج موقع بسيط يعرض معلوماته.',
    includes: [
      'صفحة رئيسية',
      'نبذة عن المستشفى',
      'عرض الأقسام أو الخدمات',
      'بيانات التواصل',
      'خريطة الموقع',
      'ربط الدومين',
      'تصميم متوافق مع الجوال',
    ],
    excludes: [
      'حجز مواعيد',
      'نماذج طلب',
      'لوحة إدارة',
      'تطبيق',
      'ربط أنظمة',
    ],
    expectedResult: 'موقع رسمي واضح يعرض المعلومات الأساسية.',
    ctaLabel: 'اختيار الباقة',
    ctaHref: '/contact',
    isHighlighted: false,
  },
  {
    id: 'recommended',
    title: 'تجربة المراجع الرقمية',
    price: '9,500 ريال سعودي',
    description: 'موقع عملي يساعد المراجع على الوصول والتواصل، ويجمع الطلبات في مكان واحد.',
    suitableFor: 'مستشفى يريد موقع يخدم المراجع فعليًا بدون تعقيد.',
    badge: 'الأكثر توصية',
    includes: [
      'تصميم موقع احترافي',
      'تحسين كامل للجوال',
      'صفحة رئيسية واضحة',
      'مركز وصول سريع بأزرار مباشرة',
      'عرض دوام الأقسام',
      'زر واتساب',
      'زر اتصال',
      'زر خريطة',
      'زر طوارئ',
      'زر شكاوى',
      'نموذج طلب موعد أو استفسار',
      'نموذج شكاوى',
      'تصنيف الطلبات',
      'لوحة متابعة بسيطة',
      'طلبات جديدة — قيد المتابعة — تم الرد',
      'تغيير حالة الطلب',
      'تنظيم الطلبات بدل تشتتها',
      'جاهز للتطوير لاحقًا',
    ],
    excludes: [
      'تطبيق جوال',
      'ربط مع أنظمة المستشفى',
      'بيانات طبية أو نظام مرضى',
      'حجز مرتبط بجدول الأطباء',
      'رسائل SMS',
    ],
    expectedResult: 'موقع يخدم المراجع فعليًا ويجمع الطلبات بشكل منظم.',
    recommendationReason: 'أفضل توازن بين السعر والفائدة، ويعطي نتيجة واضحة مباشرة.',
    ctaLabel: 'اختيار الباقة',
    ctaHref: '/contact',
    isHighlighted: true,
  },
  {
    id: 'advanced',
    title: 'التحول الرقمي المرحلي',
    price: 'ابتداءً من 25,000 ريال سعودي',
    description: 'تطوير شامل يشمل الموقع، الحجز، وتحسين أو بناء تطبيق.',
    suitableFor: 'مستشفى يريد تطوير رقمي متكامل.',
    includes: [
      'تحليل الموقع والتطبيق الحالي',
      'تحليل تجربة المراجع وتحديد المشاكل',
      'تطوير موقع متقدم',
      'مركز وصول متكامل',
      'نظام حجز متقدم',
      'لوحة إدارة موسعة',
      'إدارة الطلبات والحجوزات',
      'تصنيف حسب الأقسام',
      'تحسين التطبيق أو بناء تطبيق جديد',
      'خطة تطوير مرحلية',
      'تجهيز للتوسع',
    ],
    excludes: [
      'ربط مباشر مع الأنظمة الداخلية',
      'بيانات طبية حساسة',
      'نظام إدارة مرضى كامل',
      'تكاليف خارجية (استضافة، رسائل)',
      'أي إضافات خارج الاتفاق',
    ],
    expectedResult: 'نظام رقمي متكامل قابل للتوسع.',
    importantNote: 'السعر يتغير حسب حجم التطبيق والخصائص المطلوبة.',
    ctaLabel: 'طلب عرض',
    ctaHref: '/contact',
    isHighlighted: false,
  },
] as const satisfies {
  id: string
  title: string
  price: string
  description: string
  suitableFor: string
  badge?: string
  includes: readonly string[]
  excludes: readonly string[]
  expectedResult: string
  recommendationReason?: string
  importantNote?: string
  ctaLabel: string
  ctaHref: string
  isHighlighted: boolean
}[]

/* ─── Comparison row data ───────────────────────────────────────────────────── */

const comparisonRows = [
  { label: 'نوع الموقع', basic: 'تعريفي', recommended: 'تفاعلي + خدمي', advanced: 'متقدم + متكامل' },
  { label: 'نماذج وطلبات', basic: false, recommended: true, advanced: true },
  { label: 'لوحة إدارة', basic: false, recommended: 'بسيطة', advanced: 'موسعة' },
  { label: 'نظام حجز', basic: false, recommended: false, advanced: true },
  { label: 'تطبيق جوال', basic: false, recommended: false, advanced: 'تحسين أو بناء' },
  { label: 'جاهز للتوسع', basic: 'محدود', recommended: true, advanced: true },
]

/* ─── Small check / dash SVG for comparison table ──────────────────────────── */

function CompareCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-label="متاح" className="mx-auto">
      <circle cx="9" cy="9" r="9" fill="#EDF7F4" />
      <path d="M5.5 9.5l2.5 2.5 4.5-5" stroke="#007A5A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CompareMinus() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-label="غير متاح" className="mx-auto">
      <circle cx="9" cy="9" r="9" fill="#F3F4F6" />
      <path d="M6 9h6" stroke="#D1D5DB" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

type CompareValue = string | boolean

function CompareCell({ value }: { value: CompareValue }) {
  if (value === true) return <CompareCheck />
  if (value === false) return <CompareMinus />
  return <span className="text-xs text-[#17324D] font-medium text-center block">{value}</span>
}

/* ─── Stage strip ───────────────────────────────────────────────────────────── */

const stages = [
  { num: '١', label: 'الحضور الرسمي', sub: 'موقع تعريفي', price: '2,500 ريال' },
  { num: '٢', label: 'تجربة المراجع', sub: 'موقع خدمي', price: '9,500 ريال' },
  { num: '٣', label: 'التحول الرقمي', sub: 'موقع + حجز + تطبيق', price: 'من 25,000 ريال' },
]

/* ─── Section component ─────────────────────────────────────────────────────── */

const DELAY_CLASSES = ['', 'animation-delay-150', 'animation-delay-300'] as const

export default function PackagesPricingSection() {
  return (
    <section
      aria-labelledby="packages-heading"
      className="bg-[#F7FAF9] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <SectionHeader
          headingId="packages-heading"
          eyebrow="الحضور الرقمي"
          title="اختر الباقة المناسبة لتطوير الحضور الرقمي للمستشفى"
          subtitle="ثلاث مراحل واضحة: موقع رسمي، موقع عملي يخدم المراجع، وتطوير شامل يشمل الحجز والتطبيق."
          className="max-w-2xl mx-auto"
        />

        {/* ── Three-stage strip ── */}
        <div className="mt-10 mb-14 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-3xl mx-auto animate-fade-in-up animation-delay-100">
          {stages.map((stage, i) => (
            <div key={stage.num} className="flex items-center gap-3 flex-1">
              <div
                className={[
                  'flex-1 flex items-center gap-3 px-4 py-3 rounded-lg border',
                  i === 1
                    ? 'bg-[#17324D] border-[#17324D] text-white'
                    : 'bg-white border-[rgba(0,0,0,0.08)] text-[#17324D]',
                ].join(' ')}
              >
                <span
                  className={[
                    'text-xl font-bold shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
                    i === 1 ? 'bg-white/15 text-white' : 'bg-[#EDF7F4] text-[#007A5A]',
                  ].join(' ')}
                >
                  {stage.num}
                </span>
                <div className="min-w-0">
                  <p className={['text-sm font-semibold leading-snug', i === 1 ? 'text-white' : 'text-[#17324D]'].join(' ')}>
                    {stage.label}
                  </p>
                  <p className={['text-xs mt-0.5', i === 1 ? 'text-white/70' : 'text-[#667085]'].join(' ')}>
                    {stage.sub}
                  </p>
                </div>
              </div>

              {/* Arrow connector — not shown after last item */}
              {i < stages.length - 1 && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[#667085] sm:rotate-0 rotate-90 hidden sm:block"
                >
                  <path d="M5 8h6M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* ── Pricing cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 stagger">
          {packages.map((pkg, i) => (
            <div
              key={pkg.id}
              className={i === 1 ? 'lg:-translate-y-3' : ''}
            >
              <PricingCard
                title={pkg.title}
                price={pkg.price}
                description={pkg.description}
                suitableFor={pkg.suitableFor}
                badge={'badge' in pkg ? pkg.badge : undefined}
                includes={[...pkg.includes]}
                excludes={[...pkg.excludes]}
                expectedResult={pkg.expectedResult}
                recommendationReason={'recommendationReason' in pkg ? pkg.recommendationReason : undefined}
                importantNote={'importantNote' in pkg ? pkg.importantNote : undefined}
                ctaLabel={pkg.ctaLabel}
                ctaHref={pkg.ctaHref}
                isHighlighted={pkg.isHighlighted}
                animationDelay={DELAY_CLASSES[i]}
              />
            </div>
          ))}
        </div>

        {/* ── Comparison section ── */}
        <div
          id="comparison"
          className="mt-20 animate-fade-in-up animation-delay-300"
          aria-labelledby="comparison-heading"
        >
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-2">
              جدول المقارنة
            </p>
            <h2
              id="comparison-heading"
              className="text-xl sm:text-2xl font-bold text-[#17324D]"
            >
              مقارنة مختصرة للباقات
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[rgba(0,0,0,0.08)] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <table className="w-full text-sm" dir="rtl">
              <thead>
                <tr className="border-b border-[rgba(0,0,0,0.06)]">
                  <th className="px-5 py-4 text-start text-xs font-semibold text-[#667085] uppercase tracking-wider w-1/3">
                    الميزة
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-[#667085] uppercase tracking-wider">
                    الأساسية
                  </th>
                  <th className="px-4 py-4 text-center bg-[#F7FAF9] relative">
                    <span className="text-xs font-bold text-[#17324D] uppercase tracking-wider">
                      الموصى بها
                    </span>
                    <span className="absolute -top-0 right-0 left-0 h-0.5 bg-[#17324D] rounded-t-none" />
                  </th>
                  <th className="px-4 py-4 text-center text-xs font-semibold text-[#667085] uppercase tracking-wider">
                    المتقدمة
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={[
                      'border-b border-[rgba(0,0,0,0.04)] last:border-0',
                      i % 2 === 1 ? 'bg-[#FAFAFA]' : '',
                    ].join(' ')}
                  >
                    <td className="px-5 py-3.5 text-sm text-[#17324D] font-medium">
                      {row.label}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CompareCell value={row.basic} />
                    </td>
                    <td className="px-4 py-3.5 text-center bg-[#F7FAF9]">
                      <CompareCell value={row.recommended} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CompareCell value={row.advanced} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Final recommendation CTA ── */}
        <div className="mt-14 text-center animate-fade-in-up animation-delay-300">
          <div className="inline-block max-w-xl mx-auto px-6 sm:px-10 py-8 rounded-xl bg-white border border-[rgba(0,0,0,0.08)] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
              توصيتنا
            </p>
            <p className="text-base sm:text-lg font-medium text-[#17324D] leading-relaxed">
              ابدأ بالباقة الثانية إذا هدفك نتيجة واضحة بدون تعقيد، ثم توسع لاحقًا حسب الحاجة.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/967733607917"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#17324D] text-white rounded-lg font-semibold text-sm hover:bg-[#1e4060] transition-colors duration-150 active:scale-[0.98]"
              >
                تواصل معنا الآن
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M10 7H4M6.5 4.5L4 7l2.5 2.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#packages-heading"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F7FAF9] text-[#17324D] border border-[rgba(23,50,77,0.15)] rounded-lg font-semibold text-sm hover:bg-[#EDF7F4] transition-colors duration-150"
              >
                مراجعة الباقات
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
