import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PackagesPricingSection from '@/components/sections/PackagesPricingSection'

export const metadata: Metadata = {
  title: 'باقات تطوير الموقع | هيئة مستشفى مأرب العام',
  description:
    'باقات مقترحة لتطوير الحضور الرقمي والخدمات الإلكترونية بشكل تدريجي وواضح.',
}

export default function PackagesPage() {
  return (
    <>
      <Header />
      <main id="main-content">

        {/* ── Hero band ── */}
        <div
          className="pt-[72px]"
          style={{
            background:
              'linear-gradient(135deg, #17324D 0%, #1e4060 60%, #0E9F8C 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <nav aria-label="مسار التنقل" className="mb-4">
              <ol className="flex items-center gap-2 text-sm text-white/60">
                <li>
                  <Link
                    href="/"
                    className="hover:text-white/90 transition-colors duration-150"
                  >
                    الرئيسية
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/40">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M8 3L5 6l3 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </li>
                <li aria-current="page" className="text-white/90">
                  الباقات
                </li>
              </ol>
            </nav>

            <div className="animate-fade-in-up">
              <h1 className="text-3xl sm:text-4xl font-bold text-white leading-snug max-w-2xl">
                باقات الحضور الرقمي للمستشفى
              </h1>
              <p className="mt-3 max-w-xl text-white/70 leading-relaxed text-base sm:text-lg">
                ثلاث مراحل واضحة: موقع رسمي، موقع عملي يخدم المراجع، وتطوير
                شامل يشمل الحجز والتطبيق.
              </p>
            </div>

            {/* Quick price anchors */}
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up animation-delay-150">
              {[
                { label: 'الأساسية — 2,500 ريال', href: '#packages-heading' },
                { label: 'الموصى بها — 9,500 ريال', href: '#packages-heading' },
                { label: 'المتقدمة — من 25,000 ريال', href: '#packages-heading' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="inline-block px-4 py-2 rounded-full border border-white/20 text-white/80 text-sm hover:bg-white/10 hover:text-white transition-colors duration-150"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Pricing section ── */}
        <PackagesPricingSection />

      </main>
      <Footer />
    </>
  )
}
