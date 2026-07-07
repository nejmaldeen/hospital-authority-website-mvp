import Image from 'next/image'
import Link from 'next/link'
import { heroContent, heroCards } from '@/data/site'
import CTAPathCard from '@/components/ui/CTAPathCard'

const HERO_POSTER = '/assets/hero/hero-hospital-gate-poster.png'
const HERO_VIDEO  = '/assets/hero/hero-hospital-gate-video.mp4'

/* ─── Inline SVG icons — no external icon library needed ─── */

function EmergencyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M11 2.5v17M2.5 11h17"
        stroke="#C83240"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ClinicsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="3" y="7.5" width="16" height="12" rx="2" stroke="#007A5A" strokeWidth="1.75" />
      <path
        d="M7.5 7.5V5.5a1.5 1.5 0 013 0v2M11.5 7.5V5.5a1.5 1.5 0 013 0v2"
        stroke="#007A5A"
        strokeWidth="1.75"
      />
      <path
        d="M11 11.5v3M9.5 13h3"
        stroke="#007A5A"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SpecialistsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="7.5" r="3.75" stroke="#0E9F8C" strokeWidth="1.75" />
      <path
        d="M3.5 19.5c0-4.142 3.358-7.5 7.5-7.5s7.5 3.358 7.5 7.5"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function getCardIcon(id: string) {
  if (id === 'emergency') return <EmergencyIcon />
  if (id === 'clinics') return <ClinicsIcon />
  return <SpecialistsIcon />
}

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title">

      {/* ── Hero band with video background ── */}
      <div className="relative flex min-h-[88dvh] items-center overflow-hidden">

        {/* Fallback poster — always visible beneath video; ensures hero looks good
            before video loads, on low-power devices, or when motion is reduced */}
        <Image
          src={HERO_POSTER}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
          aria-hidden="true"
        />

        {/* Video background — autoplays silently; hidden for prefers-reduced-motion */}
        <video
          className="absolute inset-0 h-full w-full object-cover object-center motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_POSTER}
          aria-hidden="true"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Gradient overlay — darker on the right (Arabic text side) so the gate
            stays visible on the left while text remains at WCAG AA contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to left, rgba(23,50,77,0.88) 0%, rgba(23,50,77,0.60) 52%, rgba(23,50,77,0.36) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Bottom fade — softens the transition into the CTA cards below */}
        <div
          className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(23, 50, 77, 0.55))' }}
          aria-hidden="true"
        />

        {/* Hero text content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-[96px] pb-36 sm:pb-40">
          <h1
            id="hero-title"
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.18] animate-fade-in-up"
            style={{ letterSpacing: '-0.01em' }}
          >
            {heroContent.title}
          </h1>

          <p className="mt-5 max-w-xl text-lg sm:text-xl text-white/75 leading-relaxed animate-fade-in-up animation-delay-150">
            {heroContent.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up animation-delay-300">
            <Link
              href={heroContent.primaryCTA.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[#007A5A] px-6 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-[#006347] active:scale-[0.96]"
            >
              {heroContent.primaryCTA.label}
            </Link>
            <Link
              href={heroContent.secondaryCTA.href}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-white/20 active:scale-[0.96]"
            >
              {heroContent.secondaryCTA.label}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Floating CTA cards — overlap the hero by 64px ── */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {heroCards.map((card) => (
            <CTAPathCard
              key={card.id}
              title={card.titleAr}
              description={card.descriptionAr}
              href={card.href}
              isEmergency={card.isEmergency}
              icon={getCardIcon(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Breathing room below the cards */}
      <div className="h-16" aria-hidden="true" />
    </section>
  )
}
