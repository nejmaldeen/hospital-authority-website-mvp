import Link from 'next/link'
import { siteInfo } from '@/data/site'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#17324D] text-white/80 scroll-mt-[72px]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 sm:pt-14">

        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

          {/* Identity block — spans 2 cols on lg */}
          <div className="lg:col-span-1">
            {/* Logo mark */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10"
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1.5v13M1.5 8h13"
                    stroke="white"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-semibold text-white text-[15px]">
                {siteInfo.nameAr}
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-[220px]">
              خدمة طبية موثوقة لأبناء مأرب وإقليم سبأ.
            </p>
          </div>

          {/* Column: روابط رئيسية */}
          <nav aria-label="روابط رئيسية">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">
              روابط رئيسية
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  عن الهيئة
                </Link>
              </li>
              <li>
                <Link
                  href="/media"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  المركز الإعلامي
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  التواصل
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column: الخدمات */}
          <nav aria-label="الخدمات">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">
              الخدمات
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/clinics"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  العيادات الخارجية
                </Link>
              </li>
              <li>
                <Link
                  href="/departments"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  الأقسام الطبية
                </Link>
              </li>
              <li>
                <Link
                  href="/specialists"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  الأخصائيون
                </Link>
              </li>
              <li>
                <Link
                  href="/e-services"
                  className="text-sm text-white/60 hover:text-white/90 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
                >
                  الخدمات الإلكترونية
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column: معلومات */}
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">
              معلومات
            </p>
            <div className="space-y-3 text-right">
              <div>
                <p className="text-xs text-white/35 mb-0.5">الموقع</p>
                <p className="text-sm text-white/60">مأرب، اليمن</p>
              </div>
              <div>
                <p className="text-xs text-white/35 mb-0.5">بيانات التواصل</p>
                <p className="text-xs text-white/35 leading-relaxed">
                  تُضاف بعد التحقق الرسمي
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>جميع الحقوق محفوظة — هيئة مستشفى مأرب العام</span>
          <div className="flex items-center gap-4">
            <Link
              href="/admin-demo"
              className="text-white/20 hover:text-white/50 transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded"
            >
              لوحة متابعة تجريبية
            </Link>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
