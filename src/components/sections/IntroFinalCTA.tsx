import Link from 'next/link'

export default function IntroFinalCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-[#007A5A] py-16 sm:py-24"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs font-semibold tracking-widest text-[#A8EDD8] uppercase mb-4">
          الخطوة التالية
        </p>
        <h2
          id="cta-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug mb-5"
        >
          الآن شاهد التصور العملي
        </h2>
        <p className="text-white/75 text-base sm:text-xl leading-relaxed max-w-xl mx-auto mb-10">
          بعد توضيح الفكرة، يمكن الآن مشاهدة النموذج التجريبي الذي يوضح كيف
          تعمل رحلة المراجع من الدخول للموقع حتى إرسال الطلب وظهوره للإدارة.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-3 bg-white text-[#007A5A] font-bold text-lg sm:text-xl px-10 sm:px-14 py-4 sm:py-5 rounded-2xl shadow-lg hover:bg-[#F0FBF7] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
        >
          عرض النموذج التجريبي
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            className="rotate-180 shrink-0"
          >
            <path
              d="M4 11h14M11 5l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <p className="mt-6 text-white/45 text-sm">
          سيفتح الموقع التجريبي — يمكن تصفحه بالكامل وإرسال طلب تجريبي
        </p>
      </div>
    </section>
  )
}
