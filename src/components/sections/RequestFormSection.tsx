'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  DEMO_REQUESTS_KEY,
  REQUEST_TYPES,
  DEPARTMENTS,
  buildRequestWhatsAppUrl,
  type DemoRequest,
  type RequestType,
  type Department,
} from '@/data/demoRequests'

type PreselectDetail = { requestType?: RequestType; department?: Department; note?: string }

function generateId(): string {
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

const inputBase = [
  'w-full px-4 py-3 rounded-xl text-sm text-[#17324D] bg-[#F7FAF9]',
  'border transition-colors duration-150',
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
].join(' ')

const inputNormal = 'border-[rgba(0,0,0,0.1)] focus:border-[#0E9F8C]'
const inputError  = 'border-[#C83240]'

export default function RequestFormSection() {
  const [name,        setName]        = useState('')
  const [phone,       setPhone]       = useState('')
  const [requestType, setRequestType] = useState<RequestType | ''>('')
  const [department,  setDepartment]  = useState<Department  | ''>('')
  const [note,        setNote]        = useState('')
  const [errors,      setErrors]      = useState<Record<string, string>>({})
  const [submitted,   setSubmitted]   = useState(false)
  const [savedReq,    setSavedReq]    = useState<DemoRequest | null>(null)
  const [isPrefilled, setIsPrefilled] = useState(false)

  useEffect(() => {
    /* Read URL params on mount — handles cross-page navigation prefill */
    function applyUrlParams() {
      const params = new URLSearchParams(window.location.search)
      const rtParam   = params.get('requestType')
      const deptParam = params.get('department')
      const noteParam = params.get('note')
      let prefilled = false
      if (rtParam && (REQUEST_TYPES as readonly string[]).includes(rtParam)) {
        setRequestType(rtParam as RequestType)
        prefilled = true
      }
      if (deptParam && (DEPARTMENTS as readonly string[]).includes(deptParam)) {
        setDepartment(deptParam as Department)
        prefilled = true
      }
      if (noteParam) { setNote(noteParam); prefilled = true }
      if (prefilled) setIsPrefilled(true)
    }
    applyUrlParams()

    /* Same-page preselect events from QuickAccessCenter */
    function onPreselect(e: Event) {
      const d = (e as CustomEvent<PreselectDetail>).detail
      let triggered = false
      if (d?.requestType) { setRequestType(d.requestType); triggered = true }
      if (d?.department)  { setDepartment(d.department);   triggered = true }
      if (d?.note)        { setNote(d.note);                triggered = true }
      if (triggered) setIsPrefilled(true)
    }
    window.addEventListener('preselect-request-type', onPreselect)
    return () => window.removeEventListener('preselect-request-type', onPreselect)
  }, [])

  function validate(): boolean {
    const next: Record<string, string> = {}
    if (!name.trim())        next.name        = 'يرجى إدخال الاسم.'
    if (!phone.trim())       next.phone       = 'يرجى إدخال رقم الجوال.'
    if (!requestType)        next.requestType = 'يرجى اختيار نوع الطلب.'
    if (!department)         next.department  = 'يرجى اختيار القسم.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const req: DemoRequest = {
      id:          generateId(),
      name:        name.trim(),
      phone:       phone.trim(),
      requestType: requestType as RequestType,
      department:  department as Department,
      note:        note.trim(),
      status:      'جديد',
      createdAt:   new Date().toISOString(),
    }

    try {
      const existing: DemoRequest[] = JSON.parse(
        localStorage.getItem(DEMO_REQUESTS_KEY) ?? '[]'
      )
      existing.push(req)
      localStorage.setItem(DEMO_REQUESTS_KEY, JSON.stringify(existing))
    } catch {
      /* localStorage unavailable — continue silently */
    }

    setSavedReq(req)
    setSubmitted(true)
  }

  function handleReset() {
    setName('')
    setPhone('')
    setRequestType('')
    setDepartment('')
    setNote('')
    setErrors({})
    setSubmitted(false)
    setSavedReq(null)
    setIsPrefilled(false)
  }

  return (
    <section
      id="request-form"
      aria-labelledby="request-form-heading"
      className="bg-white py-16 sm:py-20 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
            التواصل والطلبات
          </p>
          <h2
            id="request-form-heading"
            className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
          >
            أرسل طلبك وسنوجهك للقسم المناسب
          </h2>
          <p className="mt-3 text-[#667085] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            املأ بيانات بسيطة ليتم تنظيم طلبك وتوجيهه للقسم المختص في النسخة التجريبية.
          </p>
        </div>

        {/* Form card */}
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-6 sm:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.06)]">

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate aria-label="نموذج طلب استفسار أو موعد">
                <h3 className="font-bold text-lg text-[#17324D] mb-5 leading-snug">
                  طلب استفسار أو موعد
                </h3>

                {isPrefilled && (
                  <div
                    role="note"
                    className="mb-5 flex items-start gap-2.5 rounded-xl bg-[#edf7f4] border border-[rgba(0,122,90,0.15)] px-4 py-3 text-xs text-[#007A5A] leading-relaxed"
                  >
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 mt-0.5">
                      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M8 7v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                      <circle cx="8" cy="5.5" r="0.625" fill="currentColor" />
                    </svg>
                    <span>تم تعبئة بعض الحقول تلقائيًا بناءً على اختيارك، ويمكنك تعديلها قبل الإرسال.</span>
                  </div>
                )}

                {/* Name */}
                <div className="mb-5">
                  <label htmlFor="req-name" className="block text-sm font-medium text-[#17324D] mb-1.5">
                    الاسم <span aria-hidden="true" className="text-[#C83240]">*</span>
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'req-name-err' : undefined}
                    placeholder="أدخل اسمك الكامل"
                    className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
                  />
                  {errors.name && (
                    <p id="req-name-err" role="alert" className="mt-1.5 text-xs text-[#C83240]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="mb-5">
                  <label htmlFor="req-phone" className="block text-sm font-medium text-[#17324D] mb-1.5">
                    رقم الجوال <span aria-hidden="true" className="text-[#C83240]">*</span>
                  </label>
                  <input
                    id="req-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'req-phone-err' : undefined}
                    placeholder="07xxxxxxxx"
                    dir="ltr"
                    className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                  />
                  {errors.phone && (
                    <p id="req-phone-err" role="alert" className="mt-1.5 text-xs text-[#C83240]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Request type */}
                <div className="mb-5">
                  <label htmlFor="req-type" className="block text-sm font-medium text-[#17324D] mb-1.5">
                    نوع الطلب <span aria-hidden="true" className="text-[#C83240]">*</span>
                  </label>
                  <select
                    id="req-type"
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value as RequestType)}
                    aria-required="true"
                    aria-invalid={!!errors.requestType}
                    aria-describedby={errors.requestType ? 'req-type-err' : undefined}
                    className={`${inputBase} appearance-none ${errors.requestType ? inputError : inputNormal}`}
                  >
                    <option value="">اختر نوع الطلب</option>
                    {REQUEST_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.requestType && (
                    <p id="req-type-err" role="alert" className="mt-1.5 text-xs text-[#C83240]">
                      {errors.requestType}
                    </p>
                  )}
                </div>

                {/* Department */}
                <div className="mb-5">
                  <label htmlFor="req-dept" className="block text-sm font-medium text-[#17324D] mb-1.5">
                    القسم المطلوب <span aria-hidden="true" className="text-[#C83240]">*</span>
                  </label>
                  <select
                    id="req-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as Department)}
                    aria-required="true"
                    aria-invalid={!!errors.department}
                    aria-describedby={errors.department ? 'req-dept-err' : undefined}
                    className={`${inputBase} appearance-none ${errors.department ? inputError : inputNormal}`}
                  >
                    <option value="">اختر القسم</option>
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  {errors.department && (
                    <p id="req-dept-err" role="alert" className="mt-1.5 text-xs text-[#C83240]">
                      {errors.department}
                    </p>
                  )}
                </div>

                {/* Note (optional) */}
                <div className="mb-5">
                  <label htmlFor="req-note" className="block text-sm font-medium text-[#17324D] mb-1.5">
                    الملاحظة{' '}
                    <span className="font-normal text-[#667085] text-xs">(اختياري)</span>
                  </label>
                  <textarea
                    id="req-note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="اكتب سؤالك باختصار بدون إرسال بيانات طبية حساسة."
                    className={`${inputBase} ${inputNormal} resize-none`}
                  />
                </div>

                {/* Privacy warning */}
                <div
                  role="note"
                  className="mb-6 rounded-xl bg-[#FFF8E7] border border-[rgba(180,83,9,0.2)] px-4 py-3 text-xs text-[#92400E] leading-relaxed"
                >
                  <strong>تنبيه:</strong> هذا النموذج مخصص للاستفسارات العامة وتنظيم التواصل فقط.
                  لا ترسل بيانات طبية حساسة أو نتائج فحوصات عبر النموذج.
                </div>

                <button
                  type="submit"
                  className={[
                    'w-full py-3.5 px-4 rounded-xl text-sm font-semibold min-h-[44px]',
                    'bg-[#007A5A] text-white hover:bg-[#005c42] active:scale-[0.98]',
                    'transition-all duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  إرسال الطلب
                </button>
              </form>
            ) : (
              /* ── Success state ── */
              <div>
                {/* Success message */}
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-6 flex items-start gap-3 rounded-xl bg-[#edf7f4] border border-[rgba(0,122,90,0.2)] p-4"
                >
                  <span className="text-[#007A5A] shrink-0 mt-0.5" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M6.5 10l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-semibold text-[#17324D] text-sm mb-1">تم تسجيل طلبك</p>
                    <p className="text-sm text-[#667085] leading-relaxed">
                      تم تسجيل طلبك في النسخة التجريبية. يمكنك متابعة التواصل عبر واتساب أو انتظار تواصل القسم المختص.
                    </p>
                  </div>
                </div>

                {/* Summary */}
                {savedReq && (
                  <div className="mb-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-[#F7FAF9] border border-[rgba(0,0,0,0.07)] p-4 text-sm">
                    <div>
                      <p className="text-xs text-[#667085] mb-0.5">الاسم</p>
                      <p className="font-medium text-[#17324D]">{savedReq.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#667085] mb-0.5">نوع الطلب</p>
                      <p className="font-medium text-[#17324D]">{savedReq.requestType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#667085] mb-0.5">القسم</p>
                      <p className="font-medium text-[#17324D]">{savedReq.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#667085] mb-0.5">الحالة</p>
                      <p className="font-medium text-[#0E9F8C]">{savedReq.status}</p>
                    </div>
                  </div>
                )}

                {/* Send via WhatsApp */}
                {savedReq && (
                  <a
                    href={buildRequestWhatsAppUrl(savedReq)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={[
                      'flex items-center justify-center gap-2.5 w-full py-3.5 px-4 rounded-xl text-sm font-semibold min-h-[44px]',
                      'bg-[#25D366] text-white hover:bg-[#1ebe5d] active:scale-[0.98]',
                      'transition-all duration-150 mb-3',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
                    ].join(' ')}
                  >
                    <WhatsAppIcon />
                    إرسال الطلب عبر واتساب
                  </a>
                )}

                <p className="text-xs text-[#667085] text-center leading-relaxed mb-4">
                  سيظهر هذا الطلب في{' '}
                  <Link
                    href="/admin-demo"
                    className="text-[#0E9F8C] underline hover:text-[#007A5A] transition-colors"
                  >
                    لوحة المتابعة التجريبية
                  </Link>
                  {' '}عند فتحها من نفس المتصفح.
                </p>

                <button
                  onClick={handleReset}
                  className={[
                    'w-full py-3 px-4 rounded-xl text-sm font-medium min-h-[44px]',
                    'border border-[rgba(0,0,0,0.1)] text-[#667085]',
                    'hover:border-[#007A5A] hover:text-[#007A5A]',
                    'transition-all duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
                  ].join(' ')}
                >
                  إرسال طلب جديد
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  )
}
