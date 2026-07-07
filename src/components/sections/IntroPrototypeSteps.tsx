import { introPrototypeSteps } from '@/data/intro'

export default function IntroPrototypeSteps() {
  return (
    <section
      aria-labelledby="steps-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            داخل النموذج
          </p>
          <h2
            id="steps-heading"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug mb-4"
          >
            ماذا سترى في النموذج؟
          </h2>
          <p className="text-[#667085] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            النموذج التالي يوضح كيف يمكن أن ينتقل الموقع من صفحة تعريفية فقط
            إلى تجربة عملية تساعد المراجع والإدارة.
          </p>
        </div>

        {/* Desktop: horizontal row — Mobile: vertical stack */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 sm:gap-2">
          {introPrototypeSteps.map((step, i) => (
            <div
              key={step.num}
              className="bg-[#F7FAF9] rounded-2xl border border-[rgba(0,0,0,0.06)] p-6 flex flex-col gap-3 sm:gap-4"
            >
              {/* Number + connector row on desktop */}
              <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-3">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#17324D] text-white font-bold text-base flex items-center justify-center shrink-0"
                >
                  {step.num}
                </div>
                {/* Mobile: step title inline with number */}
                <h3 className="sm:hidden text-[#17324D] font-bold text-base leading-snug">
                  {step.title}
                </h3>
              </div>
              <h3 className="hidden sm:block text-[#17324D] font-bold text-base leading-snug">
                {step.title}
              </h3>
              <p className="text-[#667085] text-sm leading-relaxed">{step.text}</p>

              {/* Mobile connector dots between steps */}
              {i < introPrototypeSteps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="sm:hidden flex justify-center pt-1"
                >
                  <svg width="2" height="20" viewBox="0 0 2 20" fill="none">
                    <line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="20"
                      stroke="#0E9F8C"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
