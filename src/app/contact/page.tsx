import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactDirectorySection from '@/components/sections/ContactDirectorySection'

export const metadata: Metadata = {
  title: 'التواصل — هيئة مستشفى مأرب العام',
  description: 'معلومات وطرق التواصل الرسمية المتاحة بعد التحقق من مصادرها.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <div
          className="pt-[72px]"
          style={{
            background: 'linear-gradient(135deg, #17324D 0%, #1e4060 60%, #0E9F8C 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <nav aria-label="مسار التنقل" className="mb-4">
              <ol className="flex items-center gap-2 text-sm text-white/60">
                <li>
                  <Link href="/" className="hover:text-white/90 transition-colors duration-150">
                    الرئيسية
                  </Link>
                </li>
                <li aria-hidden="true" className="text-white/40">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M8 3L5 6l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </li>
                <li aria-current="page" className="text-white/90">التواصل</li>
              </ol>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-snug">التواصل</h1>
            <p className="mt-3 max-w-xl text-white/70 leading-relaxed">
              معلومات وطرق التواصل الرسمية المتاحة بعد التحقق من مصادرها.
            </p>
          </div>
        </div>
        <ContactDirectorySection />
      </main>
      <Footer />
    </>
  )
}
