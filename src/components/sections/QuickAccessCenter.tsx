'use client'

import { useState } from 'react'
import Link from 'next/link'
import { buildWhatsAppUrl } from '@/data/whatsapp'
import { buildRequestFormHref, type RequestType, type Department } from '@/data/demoRequests'

const DIRECT_CALL = '782077558'

type DemoClinic = {
  id: string
  name: string
  department: Department
  status: 'available' | 'inquiry'
  statusLabel: string
  time: string
}

const DEMO_CLINICS: DemoClinic[] = [
  { id: 'internal-medicine', name: 'الباطنية',       department: 'الباطنية',       status: 'available', statusLabel: 'متاحة اليوم',     time: '9:00 ص — 1:00 ظ' },
  { id: 'pediatrics',        name: 'الأطفال',         department: 'الأطفال',         status: 'available', statusLabel: 'متاحة اليوم',     time: '9:00 ص — 1:00 ظ' },
  { id: 'obstetrics',        name: 'النساء والولادة', department: 'النساء والولادة', status: 'inquiry',   statusLabel: 'تواصل للاستفسار', time: 'حسب الجدول'       },
  { id: 'orthopedics',       name: 'العظام',          department: 'العظام',          status: 'available', statusLabel: 'متاحة اليوم',     time: '9:00 ص — 1:00 ظ' },
  { id: 'cardiology',        name: 'القلب',           department: 'القلب',           status: 'inquiry',   statusLabel: 'تواصل للاستفسار', time: 'حسب الجدول'       },
  { id: 'neurology',         name: 'المخ والأعصاب',   department: 'المخ والأعصاب',  status: 'inquiry',   statusLabel: 'تواصل للاستفسار', time: 'حسب الجدول'       },
]

type Need = {
  id: string
  label: string
  sub: string
  guidance: string
  requestType: RequestType
  department: Department
  note: string
  isEmergency: boolean
}

const NEEDS: Need[] = [
  {
    id: 'find-clinic',
    label: 'أريد معرفة العيادة المناسبة',
    sub: 'استفسار عن التخصص',
    guidance: 'أرسل طلبك وأضف ملاحظة مختصرة عن ما تحتاجه، وسنساعدك في تحديد التخصص الأنسب.',
    requestType: 'استفسار عام',
    department: 'غير متأكد',
    note: 'أريد الاستفسار عن العيادة المناسبة لحالتي.',
    isEmergency: false,
  },
  {
    id: 'clinic-schedule',
    label: 'أريد الاستفسار عن دوام عيادة',
    sub: 'مواعيد وأوقات العمل',
    guidance: 'اختر العيادة من القائمة لمعرفة الدوام وطريقة التواصل المباشر.',
    requestType: 'استفسار عن عيادة',
    department: 'العيادات الخارجية',
    note: 'أريد الاستفسار عن دوام أحد العيادات.',
    isEmergency: false,
  },
  {
    id: 'appointment',
    label: 'أريد طلب موعد أو استفسار',
    sub: 'إرسال طلب للقسم المناسب',
    guidance: 'أرسل طلبك عبر النموذج وسيتم توجيهك فوراً للقسم المناسب.',
    requestType: 'طلب موعد',
    department: 'غير متأكد',
    note: 'أريد طلب موعد أو الاستفسار عن خدمات المستشفى.',
    isEmergency: false,
  },
  {
    id: 'complaint',
    label: 'لدي شكوى أو مقترح',
    sub: 'ملاحظات وتحسينات',
    guidance: 'أرسل ملاحظتك أو مقترحك وسيتم عرضه في لوحة المتابعة التجريبية.',
    requestType: 'شكوى أو مقترح',
    department: 'غير متأكد',
    note: 'لدي شكوى أو مقترح بخصوص خدمات المستشفى.',
    isEmergency: false,
  },
  {
    id: 'emergency',
    label: 'لدي حالة عاجلة',
    sub: 'طوارئ وحالات حرجة',
    guidance: 'توجه فوراً لقسم الطوارئ. لا تعتمد على النماذج الإلكترونية في الحالات الطارئة.',
    requestType: 'استفسار عام',
    department: 'الطوارئ',
    note: '',
    isEmergency: true,
  },
]

/* ── SVG icons ─────────────────────────────────────────────────────────────── */

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13 13l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconCalendar() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 2v3M12 2v3M2 8h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconClipboard() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 8h6M6 11h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 4V3a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function IconChat() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M2 4a2 2 0 012-2h10a2 2 0 012 2v7a2 2 0 01-2 2H6l-3.5 2.5V4z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M6 7h6M6 10h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function IconAlert() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 2L2 15h14L9 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 8v3.5M9 13.5v.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconWhatsApp({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function IconPhone({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 3.5A1.5 1.5 0 014.5 2h1.879a1 1 0 01.894.553l1.342 2.683a1 1 0 01-.22 1.176L6.5 8.25C7.61 10.47 9.53 12.39 11.75 13.5l1.838-1.895a1 1 0 011.177-.22l2.683 1.342A1 1 0 0118 13.62V15.5a1.5 1.5 0 01-1.5 1.5C8.164 17 3 11.836 3 4.5v-1z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconForm({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 8h8M5 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function IconChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}
    >
      <path d="M3.5 5.5l4.5 5 4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ── Need row icon resolver ─────────────────────────────────────────────── */

function NeedIconWrap({ id, isEmergency, isSelected }: { id: string; isEmergency: boolean; isSelected: boolean }) {
  const activeBg    = isEmergency ? (isSelected ? '#fecdd3' : '#fee2e2') : '#edf7f4'
  const defaultBg   = isEmergency ? '#fff5f5' : '#F7FAF9'
  const bg          = isSelected ? activeBg : defaultBg
  const color       = isEmergency ? '#C83240' : (isSelected ? '#007A5A' : '#6b7280')

  return (
    <span
      className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-150"
      style={{ background: bg, color }}
    >
      {id === 'find-clinic'     && <IconSearch />}
      {id === 'clinic-schedule' && <IconCalendar />}
      {id === 'appointment'     && <IconClipboard />}
      {id === 'complaint'       && <IconChat />}
      {id === 'emergency'       && <IconAlert />}
    </span>
  )
}

/* ── Dispatch preselect for same-page use ──────────────────────────────── */

function dispatchPreselect(params: { requestType: RequestType; department: Department; note: string }) {
  window.dispatchEvent(new CustomEvent('preselect-request-type', { detail: params }))
}

/* ── Main component ────────────────────────────────────────────────────── */

export default function QuickAccessCenter() {
  const [selectedNeedId,   setSelectedNeedId]   = useState<string | null>(null)
  const [selectedClinicId, setSelectedClinicId] = useState<string | null>(null)

  const selectedNeed   = NEEDS.find((n) => n.id === selectedNeedId)   ?? null
  const selectedClinic = DEMO_CLINICS.find((c) => c.id === selectedClinicId) ?? null

  function handleNeedClick(id: string) {
    if (selectedNeedId === id) {
      setSelectedNeedId(null)
    } else {
      setSelectedNeedId(id)
      setSelectedClinicId(null)
    }
  }

  return (
    <section
      id="quick-access"
      aria-labelledby="quick-access-heading"
      className="bg-[#F7FAF9] py-16 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-[680px] mx-auto px-4 sm:px-6">

        {/* ── Header ── */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            خدمات المراجعين
          </p>
          <h2
            id="quick-access-heading"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            ماذا تحتاج اليوم؟
          </h2>
          <p className="mt-3 text-[#667085] text-base max-w-sm mx-auto leading-relaxed">
            اختر ما يناسبك وسنوجهك فوراً للمسار المناسب.
          </p>
        </div>

        {/* ── Needs list card ── */}
        <div
          className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
          role="group"
          aria-label="اختر احتياجك"
        >
          {NEEDS.map((need, idx) => {
            const isSelected = selectedNeedId === need.id
            return (
              <button
                key={need.id}
                onClick={() => handleNeedClick(need.id)}
                aria-pressed={isSelected}
                aria-expanded={isSelected}
                className={[
                  'w-full flex items-center gap-3 px-5 py-4 text-right min-h-[60px]',
                  'transition-colors duration-150',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E9F8C]',
                  idx < NEEDS.length - 1 ? 'border-b border-[rgba(0,0,0,0.06)]' : '',
                  isSelected
                    ? need.isEmergency
                      ? 'bg-[#fff5f5]'
                      : 'bg-[#edf7f4]'
                    : need.isEmergency
                      ? 'bg-[#fffbfb] hover:bg-[#fff5f5]'
                      : 'hover:bg-[#F7FAF9]',
                ].join(' ')}
              >
                {/* Icon */}
                <NeedIconWrap id={need.id} isEmergency={need.isEmergency} isSelected={isSelected} />

                {/* Label + sub */}
                <span className="flex-1 min-w-0">
                  <span
                    className={[
                      'block text-sm font-semibold leading-snug',
                      isSelected
                        ? need.isEmergency ? 'text-[#C83240]' : 'text-[#007A5A]'
                        : need.isEmergency ? 'text-[#C83240]' : 'text-[#17324D]',
                    ].join(' ')}
                  >
                    {need.label}
                  </span>
                  <span className="block text-xs text-[#9ca3af] mt-0.5">{need.sub}</span>
                </span>

                {/* Chevron */}
                <span
                  className={[
                    'transition-colors duration-150',
                    isSelected
                      ? need.isEmergency ? 'text-[#C83240]' : 'text-[#007A5A]'
                      : 'text-[#d1d5db]',
                  ].join(' ')}
                >
                  <IconChevronDown open={isSelected} />
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Action panel ── */}
        {selectedNeed && (
          <div
            className={[
              'mt-3 rounded-2xl border p-5',
              selectedNeed.isEmergency
                ? 'bg-white border-[rgba(200,50,64,0.2)]'
                : 'bg-white border-[rgba(0,122,90,0.15)]',
            ].join(' ')}
          >
            {/* Guidance text */}
            <p
              className={[
                'text-sm leading-relaxed',
                selectedNeed.isEmergency ? 'text-[#C83240] font-medium mb-4' : 'text-[#374151] mb-5',
              ].join(' ')}
            >
              {selectedNeed.guidance}
            </p>

            {/* ── Clinic schedule picker ── */}
            {selectedNeed.id === 'clinic-schedule' && (
              <div>
                <div className="flex items-center gap-1.5 mb-3 text-xs text-[#92400E]">
                  <span aria-hidden="true">⚠️</span>
                  <span>بيانات تجريبية — قابلة للتحديث من إدارة المستشفى.</span>
                </div>

                {/* Clinic pills */}
                <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="اختر عيادة">
                  {DEMO_CLINICS.map((clinic) => {
                    const isCSelected = selectedClinicId === clinic.id
                    return (
                      <button
                        key={clinic.id}
                        onClick={() => setSelectedClinicId(isCSelected ? null : clinic.id)}
                        aria-pressed={isCSelected}
                        className={[
                          'px-3 py-1.5 rounded-full text-xs font-medium min-h-[36px]',
                          'border transition-all duration-150',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-1',
                          isCSelected
                            ? 'bg-[#edf7f4] border-[rgba(0,122,90,0.35)] text-[#007A5A]'
                            : 'bg-[#F7FAF9] border-[rgba(0,0,0,0.08)] text-[#667085] hover:border-[rgba(0,122,90,0.25)] hover:text-[#17324D]',
                        ].join(' ')}
                      >
                        {clinic.name}
                      </button>
                    )
                  })}
                </div>

                {/* Selected clinic detail */}
                {selectedClinic && (
                  <div className="rounded-xl border border-[rgba(0,0,0,0.07)] bg-[#F7FAF9] p-4 mb-4">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span
                        className={[
                          'text-xs px-2.5 py-1 rounded-full font-medium shrink-0',
                          selectedClinic.status === 'available'
                            ? 'bg-[#edf7f4] text-[#007A5A]'
                            : 'bg-[#FFF8E7] text-[#B45309]',
                        ].join(' ')}
                      >
                        {selectedClinic.statusLabel}
                      </span>
                      <p className="font-semibold text-[#17324D] text-sm text-right">
                        عيادة {selectedClinic.name}
                      </p>
                    </div>
                    <p className="text-xs text-[#667085] mb-4">{selectedClinic.time}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          `السلام عليكم، أريد الاستفسار عن دوام عيادة ${selectedClinic.name} في هيئة مستشفى مأرب العام.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={[
                          'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold min-h-[44px]',
                          'bg-[#25D366] text-white hover:bg-[#1ebe5d]',
                          'transition-colors duration-150',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
                        ].join(' ')}
                      >
                        <IconWhatsApp size={14} />
                        استفسار عبر واتساب
                      </a>
                      <Link
                        href={buildRequestFormHref({
                          requestType: 'استفسار عن عيادة',
                          department:  selectedClinic.department,
                          note:        `أريد الاستفسار عن موعد أو دوام عيادة ${selectedClinic.name}.`,
                        })}
                        onClick={() => dispatchPreselect({
                          requestType: 'استفسار عن عيادة',
                          department:  selectedClinic.department,
                          note:        `أريد الاستفسار عن موعد أو دوام عيادة ${selectedClinic.name}.`,
                        })}
                        className={[
                          'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold min-h-[44px]',
                          'border-2 border-[#007A5A] text-[#007A5A] hover:bg-[#edf7f4]',
                          'transition-colors duration-150',
                          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
                        ].join(' ')}
                      >
                        <IconForm size={14} />
                        طلب موعد / استفسار
                      </Link>
                    </div>
                  </div>
                )}

                {/* Fallback CTA when no clinic is selected */}
                {!selectedClinic && (
                  <Link
                    href={buildRequestFormHref({
                      requestType: 'استفسار عن عيادة',
                      department:  'العيادات الخارجية',
                      note:        'أريد الاستفسار عن دوام أحد العيادات.',
                    })}
                    onClick={() => dispatchPreselect({
                      requestType: 'استفسار عن عيادة',
                      department:  'العيادات الخارجية',
                      note:        'أريد الاستفسار عن دوام أحد العيادات.',
                    })}
                    className={[
                      'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold min-h-[44px]',
                      'bg-[#007A5A] text-white hover:bg-[#005c42]',
                      'transition-colors duration-150',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
                    ].join(' ')}
                  >
                    <IconForm size={16} />
                    أرسل استفساراً عن الدوام
                  </Link>
                )}
              </div>
            )}

            {/* ── Standard need: form + WhatsApp ── */}
            {!selectedNeed.isEmergency && selectedNeed.id !== 'clinic-schedule' && (
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={buildRequestFormHref({
                    requestType: selectedNeed.requestType,
                    department:  selectedNeed.department,
                    note:        selectedNeed.note,
                  })}
                  onClick={() => dispatchPreselect({
                    requestType: selectedNeed.requestType,
                    department:  selectedNeed.department,
                    note:        selectedNeed.note,
                  })}
                  className={[
                    'flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold min-h-[44px]',
                    'bg-[#007A5A] text-white hover:bg-[#005c42] active:scale-[0.98]',
                    'transition-all duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  <IconForm size={16} />
                  أرسل طلبك عبر النموذج
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `السلام عليكم، ${selectedNeed.note} — هيئة مستشفى مأرب العام.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    'flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold min-h-[44px]',
                    'bg-white border-2 border-[#25D366] text-[#1a9d53] hover:bg-[#f0fdf4]',
                    'transition-colors duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  <IconWhatsApp size={16} />
                  واتساب
                </a>
              </div>
            )}

            {/* ── Emergency actions ── */}
            {selectedNeed.isEmergency && (
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/departments/emergency"
                  className={[
                    'flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold min-h-[44px]',
                    'border-2 border-[#C83240] text-[#C83240] hover:bg-[#fff0f1]',
                    'transition-colors duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83240] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  معلومات قسم الطوارئ
                </Link>
                <a
                  href={`tel:${DIRECT_CALL}`}
                  className={[
                    'flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold min-h-[44px]',
                    'bg-[#C83240] text-white hover:bg-[#a01e2c]',
                    'transition-colors duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83240] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  <IconPhone size={16} />
                  اتصال مباشر
                </a>
              </div>
            )}
          </div>
        )}

        {/* ── Contact strip ── */}
        <div className="mt-6 flex items-center justify-center flex-wrap gap-x-5 gap-y-2 text-sm text-[#667085]">
          <span>تواصل سريع:</span>
          <a
            href={buildWhatsAppUrl('السلام عليكم، أريد الاستفسار عن خدمات هيئة مستشفى مأرب العام.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-medium text-[#1a9d53] hover:text-[#007A5A] transition-colors"
          >
            <IconWhatsApp size={14} />
            واتساب الاستفسارات
          </a>
          <span aria-hidden="true" className="text-[#e5e7eb]">|</span>
          <a
            href={`tel:${DIRECT_CALL}`}
            className="flex items-center gap-1.5 font-medium text-[#374151] hover:text-[#17324D] transition-colors"
          >
            <IconPhone size={14} />
            اتصال مباشر
          </a>
        </div>

      </div>
    </section>
  )
}
