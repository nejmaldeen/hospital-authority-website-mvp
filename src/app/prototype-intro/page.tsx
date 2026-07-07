import type { Metadata } from 'next'
import Image from 'next/image'
import IntroAccordionSection from '@/components/sections/IntroAccordionSection'

export const metadata: Metadata = {
  title: 'تمهيد عرض النموذج | هيئة مستشفى مأرب العام',
  description:
    'صفحة تمهيدية لفهم فكرة النموذج التجريبي قبل استعراض موقع هيئة مستشفى مأرب العام.',
  robots: { index: false, follow: false },
}

export default function PrototypeIntroPage() {
  return (
    <main id="main-content">

      {/* Branded top bar — no site navigation to keep presentation focused */}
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

      <IntroAccordionSection />

    </main>
  )
}
