import { introProblemItems } from '@/data/intro'

function WarningDot() {
  return (
    <span
      aria-hidden="true"
      className="mt-1.5 w-5 h-5 rounded-full bg-amber-50 border border-amber-300 flex items-center justify-center shrink-0"
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path
          d="M5 3v3M5 7.5v.5"
          stroke="#D97706"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

export default function IntroProblemList() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            نقطة البداية
          </p>
          <h2
            id="problem-heading"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug mb-4"
          >
            ما المشكلة التي نعالجها؟
          </h2>
          <p className="text-[#667085] text-base sm:text-lg leading-relaxed mb-8">
            كثير من المراجعين يدخلون الموقع أو يبحثون بالجوال قبل زيارة
            المستشفى. إذا لم يجدوا معلومات واضحة، قد يزيد التردد والاتصالات
            المتكررة، وقد لا تعكس التجربة الرقمية جودة المستشفى الحقيقية.
          </p>

          <ul className="flex flex-col gap-4" role="list">
            {introProblemItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 bg-white rounded-xl border border-[rgba(0,0,0,0.06)] px-5 py-4 shadow-sm"
              >
                <WarningDot />
                <span className="text-[#17324D] text-base font-medium leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
