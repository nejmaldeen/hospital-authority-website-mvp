export interface IntroReasonCard {
  id: string
  title: string
  text: string
}

export interface IntroFAQItem {
  id: string
  question: string
  answer: string
  iconType: 'check' | 'shield'
}

export interface IntroStep {
  num: number
  title: string
  text: string
}

export const introReasonCards: IntroReasonCard[] = [
  {
    id: 'image',
    title: 'تحسين صورة المستشفى',
    text: 'واجهة رقمية أكثر ترتيبًا ووضوحًا تعكس مستوى المستشفى ومكانته.',
  },
  {
    id: 'access',
    title: 'تسهيل وصول المراجع',
    text: 'المراجع يعرف أين يذهب، كيف يتواصل، وما الخدمة المناسبة له بسرعة.',
  },
  {
    id: 'organize',
    title: 'تنظيم الاستفسارات',
    text: 'بدل تشتت الطلبات بين الاتصالات والواتساب والتعليقات، يتم جمعها في مسار أوضح.',
  },
]

export const introProblemItems: string[] = [
  'صعوبة وصول المراجع للمعلومة بسرعة.',
  'تكرار الأسئلة عن الدوام والأقسام والتواصل.',
  'ضعف استخدام الموقع أو التطبيق إذا لم تكن الرحلة واضحة.',
  'عدم وجود مسار واضح للاستفسارات أو الشكاوى.',
  'الصورة الرقمية قد لا تعكس قوة المستشفى الحقيقية.',
]

export const introManagementFAQ: IntroFAQItem[] = [
  {
    id: 'not-just-design',
    question: 'هل هذا مجرد تصميم موقع؟',
    answer:
      'لا. الفكرة هي تحويل الموقع إلى بوابة عملية تساعد المراجع وتدعم الإدارة، وليس مجرد واجهة شكلية.',
    iconType: 'check',
  },
  {
    id: 'no-cancel',
    question: 'هل يلغي الموقع أو التطبيق الحالي؟',
    answer:
      'لا. الهدف هو تقوية الموجود وتحسين تجربة الاستخدام، وليس مهاجمة أو إلغاء ما تم بناؤه سابقًا.',
    iconType: 'check',
  },
  {
    id: 'no-medical-data',
    question: 'هل سيدخل في بيانات طبية حساسة؟',
    answer:
      'في المرحلة الأولى لا. البداية تكون بطلبات تواصل واستفسارات عامة فقط، بدون ملفات طبية أو بيانات حساسة.',
    iconType: 'shield',
  },
  {
    id: 'no-more-burden',
    question: 'هل سيزيد العبء على الإدارة؟',
    answer:
      'الهدف العكس: تنظيم الاستفسارات والطلبات في مكان أوضح بدل تشتتها بين أكثر من قناة.',
    iconType: 'check',
  },
  {
    id: 'no-big-system',
    question: 'هل يجب البدء بتطبيق أو نظام كبير؟',
    answer:
      'لا. الأفضل أن نبدأ بخطوة آمنة وواضحة، ثم نطور الحجز أو التطبيق لاحقًا إذا ظهرت الحاجة.',
    iconType: 'check',
  },
]

export const introPrototypeSteps: IntroStep[] = [
  {
    num: 1,
    title: 'واجهة رسمية واضحة',
    text: 'تعكس مكانة المستشفى وتعطي انطباعًا موثوقًا من أول لحظة.',
  },
  {
    num: 2,
    title: 'مركز وصول سريع',
    text: 'أزرار واضحة للدوام، الأقسام، الخريطة، التواصل، الطوارئ، والشكاوى.',
  },
  {
    num: 3,
    title: 'نموذج طلب أو استفسار',
    text: 'المراجع يرسل طلبه أو استفساره بطريقة بسيطة ومنظمة.',
  },
  {
    num: 4,
    title: 'لوحة متابعة للإدارة',
    text: 'تظهر الطلبات والاستفسارات بشكل مرتب: جديد، قيد المتابعة، تم الرد.',
  },
]
