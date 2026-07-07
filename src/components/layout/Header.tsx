'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { navItems, siteInfo } from '@/data/site'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Close menu when viewport resizes to desktop */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/97 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.07)]'
          : 'bg-white/90 backdrop-blur-sm',
      ].join(' ')}
      role="banner"
    >
      {/* Skip to main content — visible on keyboard focus only */}
      <a href="#main-content" className="skip-to-content">
        تخطى إلى المحتوى الرئيسي
      </a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo + hospital name — appears on RIGHT in RTL */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 rounded-lg"
            aria-label={`${siteInfo.nameAr} - الصفحة الرئيسية`}
          >
            <Image
              src="/assets/logo/official-logo-small.png"
              alt=""
              width={64}
              height={64}
              className="h-10 w-10 object-contain"
              priority
            />
            <span className="font-semibold text-[#17324D] text-[15px] leading-snug hidden sm:block">
              {siteInfo.nameAr}
            </span>
          </Link>

          {/* Desktop navigation — appears on LEFT in RTL */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="التنقل الرئيسي"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm font-medium text-[#667085] hover:text-[#17324D] hover:bg-[#f0f4f2] rounded-lg transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger button — appears on LEFT in RTL */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[#17324D] hover:bg-[#f0f4f2] transition-colors duration-150"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? (
              /* Close icon */
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M3 3l12 12M15 3L3 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2.5 5h13M2.5 9h13M2.5 13h13"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-[rgba(0,0,0,0.06)] bg-white shadow-lg"
          aria-label="القائمة المحمولة"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-base font-medium text-[#17324D] hover:bg-[#f0f4f2] rounded-lg transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
