'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import Link from 'next/link'
import {
  DEMO_REQUESTS_KEY,
  REQUEST_TYPES,
  REQUEST_STATUSES,
  type DemoRequest,
  type RequestStatus,
} from '@/data/demoRequests'
import { buildWhatsAppUrl } from '@/data/whatsapp'

// ── Helpers ────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('ar', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return 'غير محدد'
  }
}

function maskPhone(phone: string): string {
  if (phone.length <= 5) return phone
  return `${phone.slice(0, 3)}****${phone.slice(-2)}`
}

function isToday(iso: string): boolean {
  try {
    const d = new Date(iso)
    const now = new Date()
    return (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    )
  } catch {
    return false
  }
}

const EMERGENCY_PATTERN = /طارئ|طوارئ|إسعاف|خطر|نزيف|حادث/

function buildReplyUrl(req: DemoRequest): string {
  const isEmergency =
    req.department === 'الطوارئ' || EMERGENCY_PATTERN.test(req.note)
  const isComplaint = req.requestType === 'شكوى أو مقترح'
  const hasDept = req.department !== 'غير متأكد'

  let body: string

  if (isEmergency) {
    body =
      'السلام عليكم، بخصوص تواصلك مع هيئة مستشفى مأرب العام.' +
      ' للحالات العاجلة، يرجى التوجه مباشرة إلى قسم الطوارئ في المستشفى.' +
      ' يمكن استخدام هذا التواصل للاستفسارات العامة فقط.'
  } else if (isComplaint) {
    body =
      'السلام عليكم، وصلت ملاحظتك إلى فريق المتابعة في هيئة مستشفى مأرب العام.' +
      ' نشكرك على تواصلك، وسيتم مراجعتها ضمن مسار المتابعة. شكرًا لك.'
  } else if (hasDept) {
    body =
      `السلام عليكم، بخصوص استفسارك عن ${req.department}،` +
      ' سيتم توجيه طلبك للقسم المختص. نرجو توضيح الوقت المناسب للتواصل معك. شكرًا لك.'
  } else {
    body =
      'السلام عليكم، بخصوص طلبك لدى هيئة مستشفى مأرب العام،' +
      ' سيتم توجيه طلبك للقسم المختص. نرجو توضيح الوقت المناسب للتواصل معك. شكرًا لك.'
  }

  return buildWhatsAppUrl(body)
}

// ── Status configuration ───────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  RequestStatus,
  { bg: string; text: string; border: string; label: string }
> = {
  'جديد':         { bg: 'bg-[#EFF6FF]', text: 'text-[#1D4ED8]', border: 'border-[#BFDBFE]', label: 'جديد' },
  'قيد المتابعة': { bg: 'bg-[#FFFBEB]', text: 'text-[#B45309]', border: 'border-[#FDE68A]', label: 'قيد المتابعة' },
  'تم الرد':      { bg: 'bg-[#ECFDF5]', text: 'text-[#065F46]', border: 'border-[#A7F3D0]', label: 'تم الرد' },
  'مغلق':         { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', border: 'border-[#E5E7EB]', label: 'مغلق' },
}

// ── Sub-components ─────────────────────────────────────────────────────────

function WhatsAppIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 text-[#9CA3AF] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StatusBadge({ status }: { status: RequestStatus }) {
  const { bg, text, border } = STATUS_CONFIG[status]
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium border ${bg} ${text} ${border}`}
    >
      {status}
    </span>
  )
}

function StatCard({
  label,
  value,
  sub,
  amber,
}: {
  label: string
  value: string | number
  sub?: string
  amber?: boolean
}) {
  return (
    <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.07)] p-4 sm:p-5 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
      <p className="text-xs text-[#667085] mb-2 leading-snug">{label}</p>
      <p
        className={`text-xl sm:text-2xl font-bold truncate leading-tight ${
          amber ? 'text-[#B45309]' : 'text-[#17324D]'
        }`}
      >
        {value}
      </p>
      {sub && (
        <p className="text-xs text-[#9CA3AF] mt-1.5 leading-snug">{sub}</p>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.07)] shadow-[0_1px_6px_rgba(0,0,0,0.04)] text-center py-14 px-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#F0F4F8] mb-5">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#667085"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h2 className="text-lg font-bold text-[#17324D] mb-2">
        لا توجد طلبات تجريبية بعد
      </h2>
      <p className="text-[#667085] text-sm leading-relaxed max-w-sm mx-auto mb-2">
        أرسل طلبًا من نموذج «طلب استفسار أو موعد» في الصفحة الرئيسية، ثم عد
        إلى هذه اللوحة لمشاهدة طريقة تنظيم الطلبات.
      </p>
      <p className="text-xs text-[#9CA3AF] max-w-xs mx-auto mb-7 leading-relaxed">
        بعد إرسال الطلب من نفس المتصفح سيظهر هنا مباشرة، لأن النسخة الحالية
        تعتمد على التخزين المحلي فقط.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/#request-form"
          className={[
            'inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold',
            'bg-[#007A5A] text-white hover:bg-[#005c42] active:scale-[0.98]',
            'transition-all duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
          ].join(' ')}
        >
          إرسال طلب تجريبي
        </Link>
        <Link
          href="/"
          className={[
            'inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium',
            'border border-[rgba(0,0,0,0.1)] text-[#667085]',
            'hover:border-[#007A5A] hover:text-[#007A5A]',
            'transition-all duration-150',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2',
          ].join(' ')}
        >
          العودة للرئيسية
        </Link>
      </div>
    </div>
  )
}

function InsightCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.07)] p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
      <p className="text-xs font-semibold text-[#0E9F8C] mb-2 leading-snug">{title}</p>
      {children}
    </div>
  )
}

function ReportRow({
  label,
  value,
  amber,
}: {
  label: string
  value: string
  amber?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-[rgba(0,0,0,0.05)] last:border-0">
      <span className="text-xs text-[#667085]">{label}</span>
      <span
        className={`text-sm font-semibold tabular-nums ${
          amber ? 'text-[#B45309]' : 'text-[#17324D]'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

// ── Detail row inside accordion panel ─────────────────────────────────────

function DetailRow({
  label,
  value,
  ltr,
}: {
  label: string
  value: string
  ltr?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-[rgba(0,0,0,0.05)] last:border-0">
      <span className="text-xs text-[#667085] shrink-0 pt-0.5 w-24">{label}</span>
      <span
        className="text-sm font-medium text-[#17324D] leading-relaxed text-left flex-1"
        dir={ltr ? 'ltr' : undefined}
      >
        {value}
      </span>
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────

export default function AdminDemoDashboard() {
  const [requests, setRequests] = useState<DemoRequest[]>([])
  const [loaded, setLoaded] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<RequestStatus | 'الكل'>('الكل')
  const [typeFilter, setTypeFilter] = useState<string>('الكل')
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null)
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    function load() {
      try {
        const raw = localStorage.getItem(DEMO_REQUESTS_KEY)
        if (raw) {
          const parsed: unknown = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            setRequests(
              [...(parsed as DemoRequest[])].sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
              )
            )
          }
        }
      } catch {
        /* corrupted localStorage — show empty state */
      }
      setLoaded(true)
    }
    load()
    return () => {
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
    }
  }, [])

  function updateStatus(id: string, newStatus: RequestStatus) {
    setRequests((prev) => {
      const updated = prev.map((r) =>
        r.id === id ? { ...r, status: newStatus } : r
      )
      try {
        localStorage.setItem(DEMO_REQUESTS_KEY, JSON.stringify(updated))
      } catch {
        /* ignore */
      }
      return updated
    })
    if (feedbackTimer.current) clearTimeout(feedbackTimer.current)
    setStatusFeedback('تم تحديث حالة الطلب')
    feedbackTimer.current = setTimeout(() => setStatusFeedback(null), 2500)
  }

  function clearAll() {
    if (!window.confirm('هل تريد مسح جميع الطلبات التجريبية من هذا المتصفح؟'))
      return
    try {
      localStorage.removeItem(DEMO_REQUESTS_KEY)
    } catch {
      /* ignore */
    }
    setRequests([])
    setExpandedId(null)
  }

  function toggleExpanded(id: string) {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  // ── Statistics
  const todayCount = useMemo(
    () => requests.filter((r) => isToday(r.createdAt)).length,
    [requests]
  )
  const pendingCount = useMemo(
    () =>
      requests.filter(
        (r) => r.status === 'جديد' || r.status === 'قيد المتابعة'
      ).length,
    [requests]
  )
  const topDepts = useMemo<Array<[string, number]>>(() => {
    const counts: Record<string, number> = {}
    requests.forEach((r) => {
      if (r.department && r.department !== 'غير متأكد') {
        counts[r.department] = (counts[r.department] ?? 0) + 1
      }
    })
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
  }, [requests])

  const topDept = useMemo<string | null>(
    () => topDepts[0]?.[0] ?? null,
    [topDepts]
  )

  const complaintCount = useMemo(
    () => requests.filter((r) => r.requestType === 'شكوى أو مقترح').length,
    [requests]
  )

  const topType = useMemo<string | null>(() => {
    const counts: Record<string, number> = {}
    requests.forEach((r) => {
      counts[r.requestType] = (counts[r.requestType] ?? 0) + 1
    })
    const entries = Object.entries(counts)
    if (!entries.length) return null
    return entries.sort((a, b) => b[1] - a[1])[0][0]
  }, [requests])

  const adminNote = useMemo<string>(() => {
    if (requests.length === 0)
      return 'أرسل طلبًا تجريبيًا من الصفحة الرئيسية لعرض المؤشرات هنا.'
    if (pendingCount > 2)
      return 'توجد طلبات بانتظار الرد، يُنصح بمتابعتها أولًا.'
    if (complaintCount > 0)
      return 'توجد شكاوى أو مقترحات تحتاج مراجعة إدارية.'
    if (topDept)
      return `يظهر أن ${topDept} من أكثر الأقسام طلبًا في البيانات التجريبية.`
    return 'البيانات الحالية لا تكشف عن ضغط واضح على قسم بعينه.'
  }, [requests, pendingCount, complaintCount, topDept])

  // ── Filtered list
  const filtered = useMemo(() => {
    const term = searchTerm.trim()
    return requests.filter((r) => {
      if (term && !r.name.includes(term) && !r.phone.includes(term)) return false
      if (statusFilter !== 'الكل' && r.status !== statusFilter) return false
      if (typeFilter !== 'الكل' && r.requestType !== typeFilter) return false
      return true
    })
  }, [requests, searchTerm, statusFilter, typeFilter])

  // ── Shared class strings
  const inputCls = [
    'w-full px-3.5 py-2.5 rounded-xl text-sm text-[#17324D] bg-white',
    'border border-[rgba(0,0,0,0.1)] transition-colors duration-150',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-1',
    'placeholder:text-[#9CA3AF]',
  ].join(' ')

  const selectCls = [
    'px-3 py-2.5 rounded-xl text-sm text-[#17324D] bg-white',
    'border border-[rgba(0,0,0,0.1)] transition-colors duration-150',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-1',
  ].join(' ')

  const statusSelectCls = (status: RequestStatus) =>
    [
      'text-xs border rounded-lg px-2 py-1.5 cursor-pointer',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-1',
      STATUS_CONFIG[status].bg,
      STATUS_CONFIG[status].text,
      STATUS_CONFIG[status].border,
    ].join(' ')

  const waButtonCls = [
    'inline-flex items-center gap-1.5 text-xs font-medium',
    'text-white bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98]',
    'transition-all duration-150 rounded-lg px-3 py-1.5',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-1',
    'whitespace-nowrap',
  ].join(' ')

  // ── Loading shell
  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#F7FAF9] flex items-center justify-center">
        <p className="text-[#667085] text-sm">جارٍ التحميل…</p>
      </div>
    )
  }

  return (
    <>
      <section className="min-h-screen bg-[#F7FAF9] py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Navigation links */}
          <div className="mb-6 flex items-center gap-4 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-[#667085] hover:text-[#17324D] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] rounded"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M8.5 3L5 7l3.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              الصفحة الرئيسية
            </Link>
            <span className="text-[#D1D5DB]" aria-hidden="true">|</span>
            <Link
              href="/#request-form"
              className="text-sm text-[#0E9F8C] hover:text-[#007A5A] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] rounded"
            >
              إرسال طلب تجريبي جديد
            </Link>
          </div>

          {/* Page header */}
          <div className="mb-5">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug">
                لوحة متابعة الطلبات التجريبية
              </h1>
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFF8E7] text-[#B45309] border border-[#FDE68A]">
                نسخة تجريبية
              </span>
            </div>
            <p className="text-[#667085] text-base leading-relaxed max-w-2xl">
              تعرض هذه اللوحة كيف يمكن تحويل استفسارات المراجعين إلى طلبات
              مصنفة ومؤشرات تساعد الإدارة على المتابعة واتخاذ القرار.
            </p>
          </div>

          {/* Warning box */}
          <div
            role="note"
            className="mb-8 rounded-xl bg-[#FFF8E7] border border-[rgba(180,83,9,0.2)] px-5 py-4 text-sm text-[#92400E] leading-relaxed"
          >
            <strong>تنبيه:</strong> هذه لوحة تجريبية لعرض فكرة تنظيم طلبات
            المراجعين والاستفسارات العامة، وليست نظامًا رسميًا لإدارة بيانات
            المرضى. لا تُدخل أو تعرض بيانات طبية حساسة في هذه النسخة.
          </div>

          {/* Stats — shown only when requests exist */}
          {requests.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
              <StatCard
                label="طلبات اليوم"
                value={todayCount}
                sub={
                  todayCount === 0 && requests.length > 0
                    ? `الإجمالي: ${requests.length}`
                    : undefined
                }
              />
              <StatCard
                label="بانتظار الرد"
                value={pendingCount}
                amber={pendingCount > 0}
                sub={pendingCount > 0 ? 'تحتاج إلى متابعة' : undefined}
              />
              <StatCard
                label="أكثر قسم استفساراً"
                value={topDept ?? 'لا توجد بيانات بعد'}
              />
              <StatCard label="شكاوى ومقترحات" value={complaintCount} />
            </div>
          )}

          {/* ── عين الإدارة على الطلبات ──────────────────────────── */}
          <div className="mb-8">
            <div className="mb-4">
              <h2 className="text-base font-bold text-[#17324D] mb-1">
                عين الإدارة على الطلبات
              </h2>
              <p className="text-sm text-[#667085] leading-relaxed max-w-2xl">
                مؤشرات مبسطة تساعد الإدارة على معرفة أين يتركز ضغط
                الاستفسارات وما الذي يحتاج متابعة أو توضيحًا.
              </p>
              {requests.length > 0 && (
                <p className="text-xs text-[#9CA3AF] mt-1">
                  هذه المؤشرات تعتمد على الطلبات التجريبية المحفوظة في هذا
                  المتصفح فقط.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              <InsightCard title="أكثر 3 أقسام طلبًا">
                {topDepts.length > 0 ? (
                  <ol className="space-y-2 mt-1">
                    {topDepts.map(([dept, count], i) => (
                      <li key={dept} className="flex items-center justify-between gap-2">
                        <span className="text-sm text-[#17324D] leading-snug">
                          <span className="text-[#9CA3AF] text-xs ml-1">{i + 1}.</span>
                          {dept}
                        </span>
                        <span className="text-xs font-bold text-[#007A5A] bg-[#edf7f4] px-2 py-0.5 rounded-full shrink-0">
                          {count}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-[#9CA3AF] mt-1">لا توجد بيانات كافية بعد.</p>
                )}
              </InsightCard>

              <InsightCard title="أكثر نوع طلب تكرر">
                {topType ? (
                  <p className="text-base font-bold text-[#17324D] mt-1">{topType}</p>
                ) : (
                  <p className="text-sm text-[#9CA3AF] mt-1">لا توجد بيانات كافية بعد.</p>
                )}
              </InsightCard>

              <div className="flex flex-col gap-4">
                <InsightCard title="طلبات تحتاج متابعة">
                  <p
                    className={`text-2xl font-bold mt-1 leading-tight ${
                      pendingCount > 0 ? 'text-[#B45309]' : 'text-[#17324D]'
                    }`}
                  >
                    {pendingCount}
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    {pendingCount > 0
                      ? 'بحالة جديد أو قيد المتابعة'
                      : 'لا توجد طلبات معلقة'}
                  </p>
                </InsightCard>

                <InsightCard title="الشكاوى والمقترحات">
                  <p
                    className={`text-2xl font-bold mt-1 leading-tight ${
                      complaintCount > 0 ? 'text-[#C83240]' : 'text-[#17324D]'
                    }`}
                  >
                    {complaintCount}
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    {complaintCount > 0
                      ? 'تحتاج مراجعة إدارية'
                      : 'لا توجد شكاوى حالياً'}
                  </p>
                </InsightCard>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <InsightCard title="ملاحظات إدارية">
                  <p className="text-sm text-[#17324D] leading-relaxed mt-1">
                    {adminNote}
                  </p>
                </InsightCard>
              </div>

            </div>
          </div>

          {/* ── تقرير تجريبي مختصر ──────────────────────────────── */}
          <div className="mb-8 bg-white rounded-xl border border-[rgba(0,0,0,0.07)] shadow-[0_1px_6px_rgba(0,0,0,0.04)] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(0,0,0,0.06)] flex-wrap gap-2">
              <h2 className="text-base font-bold text-[#17324D]">
                تقرير تجريبي مختصر
              </h2>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F7FAF9] border border-[rgba(0,0,0,0.07)] text-[#9CA3AF]">
                بيانات محلية فقط
              </span>
            </div>

            <div className="px-5 py-4">
              {requests.length < 2 ? (
                <>
                  <p className="text-sm text-[#667085] leading-relaxed mb-3">
                    لا توجد بيانات كافية لإظهار تقرير واضح بعد. أرسل عدة
                    طلبات تجريبية من النموذج لمشاهدة كيف يمكن أن تتحول
                    الطلبات إلى مؤشرات إدارية.
                  </p>
                  <Link
                    href="/#request-form"
                    className="text-xs font-semibold text-[#007A5A] hover:text-[#005c42] underline underline-offset-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] rounded"
                  >
                    إرسال طلب تجريبي
                  </Link>
                </>
              ) : (
                <div>
                  <ReportRow label="إجمالي الطلبات المسجلة" value={String(requests.length)} />
                  <ReportRow label="أكثر قسم عليه طلبات" value={topDept ?? '—'} />
                  <ReportRow label="أكثر نوع طلب تكرر" value={topType ?? '—'} />
                  <ReportRow label="الطلبات بانتظار الرد" value={String(pendingCount)} amber={pendingCount > 0} />
                  <ReportRow label="الشكاوى والمقترحات" value={String(complaintCount)} amber={complaintCount > 0} />
                  <div className="pt-3 mt-1">
                    <p className="text-xs text-[#667085] mb-1.5">التوصية التجريبية للإدارة</p>
                    <p className="text-sm text-[#17324D] leading-relaxed">{adminNote}</p>
                  </div>
                </div>
              )}

              <p className="text-xs text-[#9CA3AF] italic border-t border-[rgba(0,0,0,0.06)] pt-3 mt-4 leading-relaxed">
                هذا التقرير تجريبي ويعتمد على بيانات محفوظة محليًا في هذا
                المتصفح، وليس تقريرًا رسميًا.
              </p>
            </div>
          </div>

          {/* ── Requests section ──────────────────────────────────── */}
          {requests.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {/* Filters */}
              <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.07)] p-4 mb-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 min-w-0">
                    <label htmlFor="admin-search" className="sr-only">
                      بحث بالاسم أو رقم الجوال
                    </label>
                    <input
                      id="admin-search"
                      type="search"
                      placeholder="ابحث بالاسم أو رقم الجوال"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="admin-status-filter" className="sr-only">
                      تصفية حسب الحالة
                    </label>
                    <select
                      id="admin-status-filter"
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as RequestStatus | 'الكل')
                      }
                      className={selectCls}
                    >
                      <option value="الكل">الكل — الحالة</option>
                      {REQUEST_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="admin-type-filter" className="sr-only">
                      تصفية حسب نوع الطلب
                    </label>
                    <select
                      id="admin-type-filter"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className={selectCls}
                    >
                      <option value="الكل">الكل — نوع الطلب</option>
                      {REQUEST_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Count */}
              <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
                <h2 className="text-base font-bold text-[#17324D]">آخر الطلبات</h2>
                <span className="text-xs text-[#667085]">
                  {filtered.length < requests.length
                    ? `يعرض ${filtered.length} من ${requests.length} طلب`
                    : `إجمالي الطلبات: ${requests.length}`}
                </span>
              </div>

              {/* ── Accordion ─────────────────────────────────────── */}
              <div
                className="bg-white rounded-2xl border border-[rgba(0,0,0,0.07)] shadow-[0_1px_6px_rgba(0,0,0,0.04)] overflow-hidden mb-6"
                role="list"
                aria-label="قائمة الطلبات"
              >
                {filtered.length === 0 ? (
                  <p className="text-center py-10 text-sm text-[#667085]">
                    لا توجد طلبات مطابقة للبحث أو الفلاتر الحالية.
                  </p>
                ) : (
                  <div className="divide-y divide-[rgba(0,0,0,0.06)]">
                    {filtered.map((req) => {
                      const isOpen = expandedId === req.id
                      return (
                        <div key={req.id} role="listitem">

                          {/* ─ Header row (click 1 = expand) ─ */}
                          <button
                            onClick={() => toggleExpanded(req.id)}
                            aria-expanded={isOpen}
                            aria-controls={`accordion-panel-${req.id}`}
                            className={[
                              'w-full text-right px-4 sm:px-5 py-4 flex items-center gap-3',
                              'transition-colors duration-150',
                              'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-inset',
                              isOpen ? 'bg-[#F7FAF9]' : 'hover:bg-[#FAFBFC]',
                            ].join(' ')}
                          >
                            {/* Chevron */}
                            <ChevronIcon open={isOpen} />

                            {/* Name + type/dept */}
                            <div className="flex-1 min-w-0">
                              <span className="font-semibold text-[#17324D] text-sm block leading-snug truncate">
                                {req.name}
                              </span>
                              <span className="text-xs text-[#667085] mt-0.5 block truncate">
                                {req.requestType}
                                {req.department !== 'غير متأكد'
                                  ? ` — ${req.department}`
                                  : ''}
                              </span>
                            </div>

                            {/* Status badge + date */}
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <StatusBadge status={req.status} />
                              <span className="text-xs text-[#9CA3AF] whitespace-nowrap">
                                {formatDate(req.createdAt)}
                              </span>
                            </div>
                          </button>

                          {/* ─ Expanded panel ─ */}
                          {isOpen && (
                            <div
                              id={`accordion-panel-${req.id}`}
                              className="border-t border-[rgba(0,0,0,0.06)] bg-[#F7FAF9] px-4 sm:px-6 py-5"
                            >
                              {/* 5 detail rows */}
                              <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.07)] px-4 py-1 mb-4">
                                <DetailRow label="الاسم" value={req.name} />
                                <DetailRow
                                  label="رقم الجوال"
                                  value={maskPhone(req.phone)}
                                  ltr
                                />
                                <DetailRow label="نوع الطلب" value={req.requestType} />
                                <DetailRow label="القسم" value={req.department} />
                                <DetailRow
                                  label="الملاحظة"
                                  value={req.note || 'لا توجد ملاحظة إضافية.'}
                                />
                              </div>

                              {/* Action row (click 2 = execute) */}
                              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                <span className="text-xs text-[#667085] font-medium">الإجراء:</span>
                                <select
                                  value={req.status}
                                  onChange={(e) =>
                                    updateStatus(req.id, e.target.value as RequestStatus)
                                  }
                                  aria-label={`تغيير حالة طلب ${req.name}`}
                                  className={statusSelectCls(req.status)}
                                >
                                  {REQUEST_STATUSES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                  ))}
                                </select>
                                <a
                                  href={buildReplyUrl(req)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`فتح واتساب للرد على ${req.name}`}
                                  className={waButtonCls}
                                >
                                  <WhatsAppIcon />
                                  فتح واتساب للرد
                                </a>
                                <button
                                  onClick={() => setExpandedId(null)}
                                  className="text-xs text-[#9CA3AF] hover:text-[#667085] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] rounded px-1 mr-auto"
                                >
                                  طي
                                </button>
                              </div>

                              <p className="text-xs text-[#9CA3AF] italic mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)]">
                                لا تُعرض أو تُطلب أي بيانات طبية حساسة في هذه النسخة التجريبية.
                              </p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Clear button */}
              <div className="text-center pt-2 pb-4">
                <button
                  onClick={clearAll}
                  className={[
                    'text-xs text-[#9CA3AF] hover:text-[#C83240]',
                    'underline underline-offset-2 transition-colors duration-150',
                    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C83240] rounded px-1',
                  ].join(' ')}
                >
                  مسح الطلبات التجريبية
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Status update feedback toast */}
      {statusFeedback && (
        <div
          role="status"
          aria-live="polite"
          className={[
            'fixed bottom-6 left-1/2 -translate-x-1/2 z-50',
            'bg-[#007A5A] text-white text-xs font-medium',
            'px-4 py-2.5 rounded-xl shadow-lg whitespace-nowrap',
          ].join(' ')}
        >
          {statusFeedback}
        </div>
      )}
    </>
  )
}
