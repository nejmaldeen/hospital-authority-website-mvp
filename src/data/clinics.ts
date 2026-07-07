export interface Clinic {
  slug: string
  name: string
  description: string
  image: string | null
  imageStatus: 'ready' | 'weak' | 'missing' | 'icon'
  sourceNote: string
}

export const clinics: Clinic[] = [
  {
    slug: 'internal-medicine',
    name: 'عيادة باطنية عامة',
    description: 'تقديم الرعاية الطبية للأمراض الداخلية وتشخيصها ومتابعتها.',
    image: '/assets-next/clinics/clinic-internal-medicine.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — 1598KB PNG, HIGH confidence',
  },
  {
    slug: 'endoscopy',
    name: 'عيادة مناظير الجهاز الهضمي',
    description: 'فحص وتشخيص أمراض الجهاز الهضمي باستخدام تقنية المناظير.',
    image: '/assets/clinics/endoscopy.jpg',
    imageStatus: 'weak',
    sourceNote: 'asset-manifest: clinics/endoscopy.jpg — 44.7KB, 2/5 (صغيرة)',
  },
  {
    slug: 'cardiology',
    name: 'عيادة أمراض القلب والأوعية الدموية',
    description: 'تشخيص ومتابعة أمراض القلب والأوعية الدموية.',
    image: '/assets-next/clinics/clinic-cardiology.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — real photo (replaces icon), HIGH confidence',
  },
  {
    slug: 'maxillofacial-surgery',
    name: 'عيادة جراحة الوجه والفكين',
    description: 'تقديم الرعاية الجراحية لأمراض وإصابات الوجه والفكين.',
    image: '/assets/clinics/maxillofacial-surgery.jpg',
    imageStatus: 'ready',
    sourceNote: 'asset-manifest: clinics/maxillofacial-surgery.jpg — 50.7KB, 3/5',
  },
  {
    slug: 'urology',
    name: 'عيادة المسالك البولية',
    description: 'تشخيص ومعالجة أمراض الجهاز البولي.',
    image: null,
    imageStatus: 'missing',
    sourceNote: 'asset-manifest: clinics/urology.jpg — مفقودة — لا مصدر في الأرشيف',
  },
  {
    slug: 'ent',
    name: 'عيادة الأنف والأذن والحنجرة',
    description: 'تشخيص وعلاج أمراض الأنف والأذن والحنجرة.',
    image: '/assets/clinics/ent.jpg',
    imageStatus: 'weak',
    sourceNote: 'asset-manifest: clinics/ent.jpg — 39.2KB, 2/5 (صغيرة)',
  },
  {
    slug: 'orthopedics',
    name: 'جراحة العظام',
    description: 'علاج إصابات وأمراض الجهاز العظمي والمفصلي.',
    image: '/assets-next/clinics/clinic-orthopedics.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — PNG photo, HIGH confidence',
  },
  {
    slug: 'neurology',
    name: 'عيادة المخ والأعصاب',
    description: 'تشخيص ومتابعة أمراض الجهاز العصبي.',
    image: '/assets-next/clinics/clinic-neurology.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — real photo (replaces icon), HIGH confidence',
  },
  {
    slug: 'general-surgery',
    name: 'عيادة الجراحة العامة',
    description: 'تقديم الخدمات الجراحية العامة للمرضى.',
    image: '/assets/clinics/general-surgery.jpg',
    imageStatus: 'ready',
    sourceNote: 'asset-manifest: clinics/general-surgery.jpg — 68.7KB, 3/5',
  },
  {
    slug: 'psychiatry',
    name: 'عيادة الرعاية النفسية',
    description: 'تقديم الدعم والرعاية النفسية للمرضى.',
    image: '/assets/clinics/psychiatry.jpg',
    imageStatus: 'ready',
    sourceNote: 'asset-manifest: clinics/psychiatry.jpg — 102.9KB, 3/5',
  },
  {
    slug: 'pediatrics',
    name: 'عيادة الأطفال',
    description: 'رعاية صحة الأطفال والمتابعة الطبية لمراحل النمو.',
    image: '/assets-next/clinics/clinic-pediatrics.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — PNG photo, HIGH confidence (replaces 26.1KB weak)',
  },
  {
    slug: 'obstetrics-gynecology',
    name: 'عيادة النساء والولادة',
    description: 'الرعاية الصحية للمرأة ومتابعة الحمل والولادة.',
    image: '/assets-next/clinics/clinic-obstetrics-gynecology.png',
    imageStatus: 'ready',
    sourceNote: 'assets-next — PNG photo, HIGH confidence (fills missing image)',
  },
]
