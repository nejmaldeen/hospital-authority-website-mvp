import React from 'react'
import Link from 'next/link'
import { aboutPreview } from '@/data/site'

function MedicalServicesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="3" stroke="#007A5A" strokeWidth="1.75" />
      <path
        d="M10 6v8M6 10h8"
        stroke="#007A5A"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ClinicsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 17V8l7-5 7 5v9"
        stroke="#0E9F8C"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <rect x="7.5" y="11" width="5" height="6" rx="1" stroke="#0E9F8C" strokeWidth="1.75" />
    </svg>
  )
}

function StaffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="7" r="3.5" stroke="#17324D" strokeWidth="1.75" />
      <path
        d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7"
        stroke="#17324D"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

const iconMap: Record<string, (() => React.ReactElement) | undefined> = {
  services: MedicalServicesIcon,
  clinics: ClinicsIcon,
  staff: StaffIcon,
}

const iconBgMap: Record<string, string> = {
  services: 'bg-[#edf7f4]',
  clinics: 'bg-[#e6f6f4]',
  staff: 'bg-[#eef2f7]',
}

export default function AboutPreviewSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Right column (RTL first child): text content */}
          <div className="text-right">
            <p className="text-sm font-semibold text-[#0E9F8C] mb-3 tracking-wide">
              عن الهيئة
            </p>
            <h2
              id="about-preview-heading"
              className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug mb-5"
            >
              عن هيئة مستشفى مأرب العام
            </h2>
            <p className="text-[#444] text-base leading-relaxed mb-4">
              {aboutPreview.summary}
            </p>

            {/* Mission block */}
            <div className="border-r-4 border-[#0E9F8C] pr-4 mb-6">
              <p className="text-xs text-[#667085] mb-1 font-semibold uppercase tracking-wider">
                رسالتنا
              </p>
              <p className="text-sm text-[#444] leading-relaxed">
                {aboutPreview.mission}
              </p>
            </div>

            {/* Vision */}
            <p className="text-sm text-[#667085] mb-8">
              <span className="font-semibold text-[#17324D]">رؤيتنا: </span>
              {aboutPreview.vision}
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-[#007A5A] px-6 py-2.5 text-[#007A5A] font-medium text-sm hover:bg-[#007A5A] hover:text-white transition-colors duration-200 motion-reduce:transition-none"
            >
              معرفة المزيد عن الهيئة
            </Link>
          </div>

          {/* Left column: highlight cards */}
          <div className="flex flex-col gap-4">
            {aboutPreview.highlights.map((item) => {
              const Icon = iconMap[item.id]
              const bg = iconBgMap[item.id]
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-[rgba(0,0,0,0.07)] text-right"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${bg}`}
                    aria-hidden="true"
                  >
                    {Icon && <Icon />}
                  </span>
                  <div>
                    <p className="font-semibold text-[#17324D] text-sm mb-1">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}

            {/* City + country (verified) */}
            <div className="rounded-2xl bg-white p-5 border border-[rgba(0,0,0,0.07)] text-right">
              <p className="text-xs text-[#667085] mb-1">الموقع</p>
              <p className="font-semibold text-[#17324D] text-sm">مأرب، اليمن</p>
              <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                يخدم أبناء محافظة مأرب وإقليم سبأ.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
