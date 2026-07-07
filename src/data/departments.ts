export interface Department {
  slug: string
  name: string
  description: string
  image: string | null
  imageStatus: 'ready' | 'weak' | 'missing'
  sourceNote: string
  isEmergency?: boolean
}

export const departments: Department[] = [
  {
    slug: 'emergency',
    name: 'قسم الطوارئ',
    description: 'استقبال وعلاج الحالات الطارئة على مدار الساعة.',
    image: '/assets-next/departments/department-emergency.jpg',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 589KB JPG, HIGH confidence',
    isEmergency: true,
  },
  {
    slug: 'internal-medicine-surgery',
    name: 'قسم الباطنية والجراحة',
    description: 'رعاية مرضى الأمراض الباطنية والحالات الجراحية.',
    image: '/assets-next/departments/department-internal-medicine-surgery.jpg',
    imageStatus: 'ready',
    sourceNote: 'assets-next — JPG upgrade, HIGH confidence',
  },
  {
    slug: 'intensive-care',
    name: 'قسم العناية المركزة',
    description: 'رعاية الحالات الحرجة التي تستلزم متابعة مكثفة.',
    image: '/assets-next/departments/department-intensive-care.jpg',
    imageStatus: 'ready',
    sourceNote: 'assets-next — JPG, HIGH confidence',
  },
  {
    slug: 'laboratory-blood-bank',
    name: 'قسم المختبر وبنك الدم',
    description: 'إجراء التحاليل المخبرية وخدمات الدم.',
    image: '/assets-next/departments/department-laboratory-blood-bank.jpg',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 742KB JPG upgrade, HIGH confidence',
  },
  {
    slug: 'radiology',
    name: 'قسم الأشعة',
    description: 'التشخيص بالأشعة والتصوير الطبي.',
    image: '/assets-next/departments/department-radiology.jpg',
    imageStatus: 'ready',
    sourceNote: 'assets-next — JPG, HIGH confidence (replaces 44.5KB weak)',
  },
  {
    slug: 'medical-clinics',
    name: 'الأقسام الطبية',
    description: 'مجموعة من الأقسام الطبية المتخصصة لخدمة المرضى.',
    image: '/assets/departments/medical-clinics.jpg',
    imageStatus: 'ready',
    sourceNote: 'asset-manifest: departments/medical-clinics.jpg — 109.8KB, 3/5',
  },
  {
    slug: 'nursery',
    name: 'حضانة المواليد',
    description: 'رعاية المواليد الجدد والأطفال الخدج.',
    image: null,
    imageStatus: 'missing',
    sourceNote: 'no matching image — قسم النساء والأطفال.jpg is MEDIUM confidence only, pending confirmation',
  },
  {
    slug: 'surgical-operations',
    name: 'غرف العمليات',
    description: 'تجهيزات جراحية متكاملة لإجراء العمليات.',
    image: null,
    imageStatus: 'missing',
    sourceNote: 'asset-manifest: departments/surgical-operations.jpg — مفقودة',
  },
]
