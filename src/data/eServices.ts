export type EServiceStatus = 'available' | 'future' | 'info'

export type EService = {
  slug: string
  title: string
  description: string
  status: EServiceStatus
  href: string | null
  sourceNote: string
}

export const eServices: EService[] = [
  {
    slug: 'inquiries',
    title: 'طلب استفسار أو موعد',
    description: 'أرسل استفسارك أو طلب موعدك وسيتم توجيهك للقسم المناسب في النسخة التجريبية.',
    status: 'available',
    href: '/#request-form',
    sourceNote: 'نموذج تجريبي — يحفظ البيانات في المتصفح ويفتح واتساب للتواصل',
  },
  {
    slug: 'complaints',
    title: 'الشكاوى والمقترحات',
    description: 'أرسل ملاحظتك أو مقترحك لتحسين تجربة المراجعين، وسيتم عرضها في لوحة المتابعة التجريبية.',
    status: 'available',
    href: '/#request-form',
    sourceNote: 'نموذج تجريبي — يحفظ البيانات في المتصفح ويفتح واتساب للتواصل',
  },
  {
    slug: 'instructions',
    title: 'تعليمات قبل الزيارة',
    description: 'إرشادات مختصرة تساعدك على الاستعداد للزيارة والاستفادة من الخدمات بسهولة.',
    status: 'available',
    href: '/#patient-guide',
    sourceNote: 'محتوى إرشادي متاح في الصفحة الرئيسية',
  },
]
