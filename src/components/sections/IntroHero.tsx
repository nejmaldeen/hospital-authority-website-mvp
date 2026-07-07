import Image from 'next/image'

const flowSteps = ['مراجع', 'موقع واضح', 'طلب منظم', 'متابعة إدارية']

export default function IntroHero() {
  return (
    <>
      {/* Minimal branded top bar — no site navigation to keep presentation focused */}
      <div className="bg-[#17324D] border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 bg-white/10">
            <Image
              src="/assets/logo/official-logo-small.png"
              alt="شعار هيئة مستشفى مأرب العام"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-white font-semibold text-base leading-tight">
            هيئة مستشفى مأرب العام
          </span>
        </div>
      </div>

      {/* Hero */}
      <section
        aria-labelledby="intro-hero-heading"
        className="bg-[#17324D] py-16 sm:py-24"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#007A5A]/25 border border-[#0E9F8C]/40 mb-8">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#0E9F8C] shrink-0"
            />
            <span className="text-[#5DD6B4] text-sm font-medium tracking-wide">
              تمهيد قبل عرض النموذج التجريبي
            </span>
          </div>

          {/* Title */}
          <h1
            id="intro-hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-snug mb-6"
          >
            تصور عملي لتحسين تجربة المراجع الرقمية
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-12">
            هذه الصفحة تعرض فكرة مختصرة لتطوير الواجهة الرقمية للمستشفى، بحيث
            تعكس مكانة المستشفى، وتسهل على المراجع الوصول للمعلومة والتواصل،
            وتساعد الإدارة على تنظيم الطلبات والاستفسارات بشكل أوضح.
          </p>

          {/* Flow card */}
          <div
            aria-label="رحلة المراجع: من الدخول حتى المتابعة الإدارية"
            className="inline-flex flex-wrap justify-center items-center gap-x-3 gap-y-2 bg-white/8 border border-white/15 rounded-2xl px-6 sm:px-10 py-5"
          >
            {flowSteps.map((step, i) => (
              <span key={step} className="flex items-center gap-3">
                <span className="text-white font-semibold text-base sm:text-lg">
                  {step}
                </span>
                {i < flowSteps.length - 1 && (
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-[#0E9F8C] shrink-0 rotate-180"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
