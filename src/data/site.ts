export const siteInfo = {
  nameAr: 'هيئة مستشفى مأرب العام',
  nameEn: 'Marib General Hospital Authority',
  descriptionAr: 'خدمات طبية ورعاية صحية للمراجعين والمرضى في مأرب',
  city: 'مأرب',
  country: 'اليمن',
  phone: null,
  email: null,
} as const

export const navItems = [
  { label: 'الرئيسية', href: '/' },
  { label: 'العيادات', href: '/clinics' },
  { label: 'الأقسام الطبية', href: '/departments' },
  { label: 'الأخصائيون', href: '/specialists' },
  { label: 'الخدمات الإلكترونية', href: '/e-services' },
  { label: 'الباقات', href: '/packages' },
  { label: 'التواصل', href: '/contact' },
] as const

export const heroContent = {
  title: 'هيئة مستشفى مأرب العام',
  subtitle: 'خدمات طبية ورعاية صحية للمراجعين والمرضى في مأرب',
  primaryCTA: { label: 'استعرض العيادات', href: '/clinics' },
  secondaryCTA: { label: 'الأقسام الطبية', href: '/departments' },
} as const

export const heroCards = [
  {
    id: 'emergency',
    titleAr: 'الطوارئ',
    descriptionAr: 'الوصول إلى خدمات الطوارئ والرعاية العاجلة.',
    href: '/departments#emergency',
    isEmergency: true,
  },
  {
    id: 'clinics',
    titleAr: 'العيادات الخارجية',
    descriptionAr: 'استعراض العيادات الخارجية والتخصصات المتاحة.',
    href: '/clinics',
    isEmergency: false,
  },
  {
    id: 'specialists',
    titleAr: 'الأخصائيون',
    descriptionAr: 'التعرف على الأخصائيين والكوادر الطبية.',
    href: '/specialists',
    isEmergency: false,
  },
] as const

// ── Patient Paths ─────────────────────────────────────────────────────────

export interface PatientPath {
  id: string
  titleAr: string
  descriptionAr: string
  ctaLabel: string
  ctaHref: string
  isEmergency?: boolean
}

export const patientPaths: PatientPath[] = [
  {
    id: 'new-patient',
    titleAr: 'مريض جديد',
    descriptionAr: 'تعرف على العيادات والخدمات المتاحة قبل زيارتك.',
    ctaLabel: 'اعرف العيادة المناسبة',
    ctaHref: '#quick-access',
  },
  {
    id: 'emergency',
    titleAr: 'حالة طارئة',
    descriptionAr: 'للحالات العاجلة توجه مباشرة إلى قسم الطوارئ في المستشفى.',
    ctaLabel: 'معلومات الطوارئ',
    ctaHref: '/departments/emergency',
    isEmergency: true,
  },
  {
    id: 'outpatient-followup',
    titleAr: 'متابعة خارجية',
    descriptionAr: 'تابع زيارتك أو استفسر عن موعد أو دوام عيادة.',
    ctaLabel: 'استفسر عن موعد أو دوام',
    ctaHref: '#request-form',
  },
]

// ── Featured Clinics ───────────────────────────────────────────────────────

export interface FeaturedClinic {
  id: string
  nameAr: string
  /** Absolute public path, or null if image is too weak / missing */
  image: string | null
  /** True when the source file is a graphic/icon rather than a photograph */
  isIcon: boolean
}

export const featuredClinics: FeaturedClinic[] = [
  {
    id: 'cardiology',
    nameAr: 'عيادة أمراض القلب والأوعية الدموية',
    image: '/assets-next/clinics/clinic-cardiology.png',
    isIcon: false,
  },
  {
    id: 'neurology',
    nameAr: 'عيادة المخ والأعصاب',
    image: '/assets-next/clinics/clinic-neurology.png',
    isIcon: false,
  },
  {
    id: 'orthopedics',
    nameAr: 'جراحة العظام',
    image: '/assets-next/clinics/clinic-orthopedics.png',
    isIcon: false,
  },
  {
    id: 'pediatrics',
    nameAr: 'عيادة الأطفال',
    image: '/assets-next/clinics/clinic-pediatrics.png',
    isIcon: false,
  },
  {
    id: 'obstetrics-gynecology',
    nameAr: 'عيادة النساء والولادة',
    image: '/assets-next/clinics/clinic-obstetrics-gynecology.png',
    isIcon: false,
  },
  {
    id: 'internal-medicine',
    nameAr: 'عيادة باطنية عامة',
    image: '/assets-next/clinics/clinic-internal-medicine.png',
    isIcon: false,
  },
]

// ── Emergency Info ─────────────────────────────────────────────────────────

export const emergencyInfo = {
  titleAr: 'خدمات الطوارئ',
  subtitleAr: 'للحالات العاجلة، توجّه إلى قسم الطوارئ للحصول على الرعاية اللازمة.',
  ctaLabel: 'تعرف على خدمات الطوارئ',
  ctaHref: '#departments',
} as const

// ── Featured Departments ────────────────────────────────────────────────────

export type DeptImageStatus = 'ready' | 'weak' | 'missing'

export interface FeaturedDepartment {
  slug: string
  nameAr: string
  /** Short verified description — no invented stats */
  descriptionAr: string
  image: string | null
  imageStatus: DeptImageStatus
  isEmergency?: boolean
}

export const featuredDepartments: FeaturedDepartment[] = [
  {
    slug: 'emergency',
    nameAr: 'قسم الطوارئ',
    descriptionAr: 'استقبال الحالات الطارئة والحوادث والجراحية والباطنية على مدار الساعة.',
    image: '/assets-next/departments/department-emergency.jpg',
    imageStatus: 'ready',
    isEmergency: true,
  },
  {
    slug: 'internal-medicine-surgery',
    nameAr: 'قسم الباطنية والجراحة',
    descriptionAr: 'علاج الحالات الباطنية والجراحية بإشراف أطباء استشاريين مؤهلين.',
    image: '/assets-next/departments/department-internal-medicine-surgery.jpg',
    imageStatus: 'ready',
  },
  {
    slug: 'icu',
    nameAr: 'قسم العناية المركزة',
    descriptionAr: 'رعاية الحالات الحرجة بأجهزة التنفس الصناعي والمراقبة المستمرة.',
    image: '/assets-next/departments/department-intensive-care.jpg',
    imageStatus: 'ready',
  },
  {
    slug: 'laboratory',
    nameAr: 'قسم المختبر وبنك الدم',
    descriptionAr: 'إجراء التحاليل الطبية الروتينية والتخصصية لدعم التشخيص الدقيق.',
    image: '/assets-next/departments/department-laboratory-blood-bank.jpg',
    imageStatus: 'ready',
  },
  {
    slug: 'radiology',
    nameAr: 'قسم الأشعة',
    descriptionAr: 'التصوير التشخيصي بالأشعة السينية والمقطعية والموجات فوق الصوتية.',
    image: '/assets-next/departments/department-radiology.jpg',
    imageStatus: 'ready',
  },
  {
    slug: 'obstetrics-pediatrics',
    nameAr: 'قسم النساء والأطفال',
    descriptionAr: 'تقديم الرعاية الصحية للنساء والأطفال وخدمات الأمومة والولادة.',
    image: null,
    imageStatus: 'missing',
  },
]

// ── Patient Guide Steps ────────────────────────────────────────────────────

export interface PatientGuideStep {
  id: string
  step: number
  title: string
  description: string
}

export const patientGuideSteps: PatientGuideStep[] = [
  {
    id: 'before-visit',
    step: 1,
    title: 'قبل الزيارة',
    description:
      'تعرّف على العيادات والخدمات المناسبة، وجهّز بياناتك الأساسية قبل الوصول.',
  },
  {
    id: 'during-visit',
    step: 2,
    title: 'أثناء الزيارة',
    description:
      'اتبع تعليمات الاستقبال والكوادر الطبية للوصول إلى الخدمة المطلوبة بوضوح.',
  },
  {
    id: 'after-visit',
    step: 3,
    title: 'بعد الزيارة',
    description:
      'احتفظ بتعليمات الطبيب ونتائج الفحوصات، وتابع المراجعة عند الحاجة.',
  },
]

// ── E-Services ─────────────────────────────────────────────────────────────

export type EServiceStatus = 'available' | 'future'

export interface EService {
  id: string
  title: string
  description: string
  cta: string
  href: string | null
  status: EServiceStatus
}

export const eServices: EService[] = [
  {
    id: 'inquiries',
    title: 'طلب استفسار أو موعد',
    description: 'أرسل استفسارك أو طلب موعدك وسيتم توجيهك للقسم المناسب في النسخة التجريبية.',
    cta: 'إرسال طلب',
    href: '#request-form',
    status: 'available',
  },
  {
    id: 'complaints',
    title: 'الشكاوى والمقترحات',
    description: 'أرسل ملاحظتك أو مقترحك لتحسين تجربة المراجعين، وسيتم عرضها في لوحة المتابعة التجريبية.',
    cta: 'إرسال شكوى أو مقترح',
    href: '#request-form',
    status: 'available',
  },
  {
    id: 'instructions',
    title: 'تعليمات قبل الزيارة',
    description: 'إرشادات مختصرة تساعدك على الاستعداد للزيارة والاستفادة من الخدمات بسهولة.',
    cta: 'قراءة التعليمات',
    href: '#patient-guide',
    status: 'available',
  },
]

// ── Featured Specialists ───────────────────────────────────────────────────

export interface FeaturedSpecialist {
  id: string
  name: string
  specialty: string | null
  image: string | null
  imageStatus: 'ready' | 'weak' | 'missing'
  sourceNote: string
}

export const featuredSpecialists: FeaturedSpecialist[] = [
  {
    id: 'azzam-altaama',
    name: 'د/ عزام عدنان الطعمة',
    specialty: 'عيادة المخ والأعصاب',
    image: '/assets-next/specialists/dr-azzam-adnan-altaama.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 1852KB PNG portrait, HIGH confidence',
  },
  {
    id: 'hussein-ahmed',
    name: 'د/ حسين علي احمد',
    specialty: 'جراحة العظام',
    image: '/assets-next/specialists/dr-hussein-ali-ahmed.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 1697KB PNG portrait, HIGH confidence',
  },
  {
    id: 'abdullah-jadeeb',
    name: 'د/ عبدالله ناجي جديب',
    specialty: 'عيادة الأطفال',
    image: '/assets-next/specialists/dr-abdullah-naji-jadeeb.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 1849KB PNG portrait, HIGH confidence',
  },
  {
    id: 'mohammed-haneesh',
    name: 'محمد كمال ضرار حنيش',
    specialty: 'أمراض القلب والأوعية الدموية',
    image: '/assets-next/specialists/dr-mohammed-kamal-dharrar-haneesh.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 1600KB PNG portrait, HIGH confidence',
  },
]

// ── Featured News ──────────────────────────────────────────────────────────

export interface FeaturedNewsItem {
  id: string
  title: string
  excerpt: string | null
  image: string | null
  date: string | null
  imageStatus: 'ready' | 'weak' | 'missing'
  sourceNote: string
}

export const featuredNews: FeaturedNewsItem[] = [
  {
    id: 'governor-visit',
    title: 'وكيلا محافظة مأرب يزوران المستشفيات ويقدمان عيديات للمرضى',
    excerpt: null,
    image: '/assets/news/news-governor-visit.jpg',
    date: '2024-04-10',
    imageStatus: 'ready',
    sourceNote: 'marib.hospital raw_pages — 87.2KB, 3/5',
  },
  {
    id: 'ceo-meeting',
    title: 'نائب رئيس الهيئة يلتقي مع مدير مؤسسة بناء للتنمية',
    excerpt: null,
    image: '/assets/news/news-ceo-meeting.jpg',
    date: '2022-05-25',
    imageStatus: 'ready',
    sourceNote: 'marib.hospital.txt — 98.2KB, 3/5',
  },
  {
    id: 'who-visit',
    title: 'وفد من منظمة الصحة العالمية يزور هيئة مستشفى مأرب',
    excerpt: null,
    image: '/assets/news/news-who-visit.jpg',
    date: '2022-05-24',
    imageStatus: 'weak',
    sourceNote: 'marib.hospital.txt — 43.8KB, 2/5 — weak',
  },
]

// ── About Preview ─────────────────────────────────────────────────────────

export const aboutPreview = {
  summary:
    'مستشفى مركزي يخدم أبناء المنطقة وفق رسالة واضحة: تقديم رعاية طبية آمنة وذات جودة عالية، بالاستثمار الأمثل للموارد البشرية والمادية.',
  mission:
    'تلتزم الهيئة بتقديم خدمة طبية تشخيصية وعلاجية آمنة وذات جودة عالية ومتطورة تفي باحتياجات مجتمع اقليم سبأ.',
  vision: 'الصدارة بين هيئات ومستشفيات الجمهورية اليمنية.',
  highlights: [
    {
      id: 'services',
      label: 'خدمات طبية',
      description: 'رعاية تشخيصية وعلاجية شاملة من خلال أقسام متخصصة.',
    },
    {
      id: 'clinics',
      label: 'عيادات خارجية',
      description: 'اثنتا عشرة عيادة تغطي أبرز التخصصات الطبية.',
    },
    {
      id: 'staff',
      label: 'كوادر صحية',
      description: 'أطباء وأخصائيون من تخصصات متنوعة في خدمة المجتمع.',
    },
  ],
} as const

// ── FAQ Items ──────────────────────────────────────────────────────────────

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  {
    id: 'clinics-info',
    question: 'كيف أتعرف على العيادات المتاحة؟',
    answer:
      'يمكنك استعراض قسم العيادات الخارجية في الموقع للتعرف على أبرز العيادات والتخصصات المتاحة.',
  },
  {
    id: 'online-booking',
    question: 'هل توجد خدمة حجز إلكتروني؟',
    answer:
      'لا تتوفر حالياً معلومات موثقة عن الحجز الإلكتروني ضمن بيانات الموقع، وسيتم تحديث ذلك عند توفر الخدمة رسمياً.',
  },
  {
    id: 'departments-location',
    question: 'أين أجد الأقسام الطبية؟',
    answer:
      'يمكنك زيارة صفحة الأقسام الطبية أو قسم الأقسام في الصفحة الرئيسية للتعرف على الأقسام المتاحة.',
  },
  {
    id: 'contact-info',
    question: 'هل معلومات التواصل مؤكدة؟',
    answer:
      'يتم عرض معلومات التواصل فقط بعد التحقق منها من المصادر الرسمية، لذلك لا نضيف أرقاماً أو روابط غير مؤكدة.',
  },
]

// ── Theme tokens ───────────────────────────────────────────────────────────

export const themeTokens = {
  colors: {
    navy: '#17324D',
    medicalGreen: '#007A5A',
    teal: '#0E9F8C',
    background: '#F7FAF9',
    card: '#FFFFFF',
    muted: '#667085',
    emergency: '#C83240',
    border: 'rgba(0,0,0,0.08)',
  },
} as const
