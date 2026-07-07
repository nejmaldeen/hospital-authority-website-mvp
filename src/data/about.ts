export type AboutHighlight = {
  id: string
  label: string
  description: string
}

export type AboutContent = {
  summary: string
  mission: string
  vision: string
  location: string
  locationNote: string
  highlights: AboutHighlight[]
}

export const aboutContent: AboutContent = {
  summary:
    'مستشفى مركزي يخدم أبناء المنطقة وفق رسالة واضحة: تقديم رعاية طبية آمنة وذات جودة عالية، بالاستثمار الأمثل للموارد البشرية والمادية.',
  mission:
    'تلتزم الهيئة بتقديم خدمة طبية تشخيصية وعلاجية آمنة وذات جودة عالية ومتطورة تفي باحتياجات مجتمع اقليم سبأ.',
  vision: 'الصدارة بين هيئات ومستشفيات الجمهورية اليمنية.',
  location: 'مأرب، اليمن',
  locationNote: 'يخدم أبناء محافظة مأرب وإقليم سبأ.',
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
}
