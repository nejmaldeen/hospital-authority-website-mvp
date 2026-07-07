import { buildWhatsAppUrl } from '@/data/whatsapp'

export const DEMO_REQUESTS_KEY = 'hospital-demo-requests'

export const REQUEST_TYPES = [
  'استفسار عن عيادة',
  'طلب موعد',
  'استفسار عن طبيب',
  'شكوى أو مقترح',
  'استفسار عام',
] as const

export type RequestType = (typeof REQUEST_TYPES)[number]

export const DEPARTMENTS = [
  'العيادات الخارجية',
  'الطوارئ',
  'الأطفال',
  'النساء والولادة',
  'الباطنية',
  'العظام',
  'القلب',
  'المخ والأعصاب',
  'المختبر',
  'الأشعة',
  'غير متأكد',
] as const

export type Department = (typeof DEPARTMENTS)[number]

export const REQUEST_STATUSES = [
  'جديد',
  'قيد المتابعة',
  'تم الرد',
  'مغلق',
] as const

export type RequestStatus = (typeof REQUEST_STATUSES)[number]

export interface DemoRequest {
  id: string
  name: string
  phone: string
  requestType: RequestType
  department: Department
  /** General inquiry note only — no sensitive medical data */
  note: string
  status: RequestStatus
  createdAt: string
}

export function buildRequestWhatsAppUrl(
  req: Pick<DemoRequest, 'name' | 'phone' | 'requestType' | 'department' | 'note'>
): string {
  const noteText = req.note.trim() || 'لا توجد ملاحظة إضافية.'
  const message =
    `السلام عليكم، لدي طلب استفسار لدى هيئة مستشفى مأرب العام.\n` +
    `الاسم: ${req.name}\n` +
    `رقم الجوال: ${req.phone}\n` +
    `نوع الطلب: ${req.requestType}\n` +
    `القسم: ${req.department}\n` +
    `الملاحظة: ${noteText}`
  return buildWhatsAppUrl(message)
}

const CLINIC_TO_DEPT: Record<string, Department> = {
  'عيادة باطنية عامة': 'الباطنية',
  'عيادة مناظير الجهاز الهضمي': 'الباطنية',
  'عيادة أمراض القلب والأوعية الدموية': 'القلب',
  'أمراض القلب والأوعية الدموية': 'القلب',
  'عيادة جراحة الوجه والفكين': 'العيادات الخارجية',
  'عيادة المسالك البولية': 'العيادات الخارجية',
  'عيادة الأنف والأذن والحنجرة': 'العيادات الخارجية',
  'جراحة العظام': 'العظام',
  'عيادة المخ والأعصاب': 'المخ والأعصاب',
  'عيادة الجراحة العامة': 'العيادات الخارجية',
  'عيادة الرعاية النفسية': 'العيادات الخارجية',
  'عيادة الأطفال': 'الأطفال',
  'عيادة النساء والولادة': 'النساء والولادة',
}

export function getClinicDepartment(clinicName: string): Department {
  return CLINIC_TO_DEPT[clinicName] ?? 'العيادات الخارجية'
}

export function getSpecialistDepartment(specialty: string | null): Department {
  if (!specialty) return 'غير متأكد'
  return CLINIC_TO_DEPT[specialty] ?? 'العيادات الخارجية'
}

export function buildRequestFormHref(params: {
  requestType?: RequestType
  department?: Department
  note?: string
}): string {
  const p = new URLSearchParams()
  if (params.requestType) p.set('requestType', params.requestType)
  if (params.department) p.set('department', params.department)
  if (params.note) p.set('note', params.note)
  const qs = p.toString()
  return qs ? `/?${qs}#request-form` : '/#request-form'
}
