export type GoogleReview = {
  id: string
  name: string
  isLocalGuide: boolean
  date: string
  text: string
  image: string | null
  avatarBg: string
  avatarText: string
}

export const googleReviews: GoogleReview[] = [
  {
    id: 'r01',
    name: 'وديع السفياني',
    isLocalGuide: true,
    date: 'منذ سنتين',
    text: 'تُعدّ هيئة مستشفى مأرب العام من أفضل المستشفيات في محافظة مأرب، وتتميز بموقعها الملائم في وسط المدينة، وأبنيتها المنظمة والحديثة.',
    image: null,
    avatarBg: '#dff0ea',
    avatarText: '#007A5A',
  },
  {
    id: 'r02',
    name: 'محسن محسن',
    isLocalGuide: true,
    date: 'منذ 3 سنوات',
    text: 'مستشفى ممتاز يضم مركزاً للغسيل الكلوي والأطراف الاصطناعية، وعيادات لطب العيون والعظام والباطنية، وقسم طوارئ وأشعة وغرف عمليات وأجنحة خاصة وعامة ووحدة عناية مركزة.',
    image: null,
    avatarBg: '#dde7f0',
    avatarText: '#17324D',
  },
  {
    id: 'r03',
    name: 'حمدي علي',
    isLocalGuide: true,
    date: 'منذ 4 سنوات',
    text: 'مستشفى ممتاز يضم كوادر في جميع التخصصات ويستقبل جميع الحالات دون استثناء. يتسم العاملون بالاهتمام بالمرضى. نشكرهم على جهودهم في خدمة الوطن والمواطنين.',
    image: null,
    avatarBg: '#d9f2ee',
    avatarText: '#0E9F8C',
  },
  {
    id: 'r04',
    name: 'محمد عمر',
    isLocalGuide: true,
    date: 'منذ 4 سنوات',
    text: 'مستشفى مركزي يخدم شريحة واسعة من أبناء المحافظة والنازحين، يضم جميع التخصصات في عيادات خارجية ومراكز متخصصة للغسيل الكلوي والعلاج الطبيعي والدعم النفسي والاجتماعي.',
    image: null,
    avatarBg: '#dff0ea',
    avatarText: '#007A5A',
  },
  {
    id: 'r05',
    name: 'حمزة صالح أسعد',
    isLocalGuide: false,
    date: 'منذ سنة',
    text: 'شكر وتقدير لجميع من بذلوا جهودهم في تقديم الخدمة اللازمة للمواطنين.',
    image: null,
    avatarBg: '#dde7f0',
    avatarText: '#17324D',
  },
  {
    id: 'r06',
    name: 'عامر عبدالمجيد',
    isLocalGuide: true,
    date: 'منذ 5 سنوات',
    text: 'مستشفى مكرّس حقاً بكل معنى الكلمة، وأتقدم بخالص الشكر والتقدير لجميع كوادر هيئة مستشفى مأرب العام.',
    image: null,
    avatarBg: '#d9f2ee',
    avatarText: '#0E9F8C',
  },
  {
    id: 'r07',
    name: 'سالم المرادي',
    isLocalGuide: false,
    date: 'منذ 4 سنوات',
    text: 'نشكر الله ثم الإدارة الطبية والصيدلية وجميع موظفي المستشفى على تقديم رعاية صحية شاملة للأطفال ذوي الإعاقات الفكرية والبصرية والسمعية، وتوفير جميع الفحوصات في مكان واحد.',
    image: null,
    avatarBg: '#dff0ea',
    avatarText: '#007A5A',
  },
  {
    id: 'r08',
    name: 'sniper YE',
    isLocalGuide: true,
    date: 'منذ سنتين',
    text: 'تجربة رائعة، والأطباء كانوا متميزين ومتعاونين جداً.',
    image: null,
    avatarBg: '#dde7f0',
    avatarText: '#17324D',
  },
  {
    id: 'r09',
    name: 'مبارك الحنشلي',
    isLocalGuide: true,
    date: 'منذ 8 سنوات',
    text: 'يقدم المستشفى خدماته للمرضى بطاقة استيعابية عالية قدر الإمكان في حدود الإمكانيات المتاحة.',
    image: null,
    avatarBg: '#d9f2ee',
    avatarText: '#0E9F8C',
  },
  {
    id: 'r10',
    name: 'عبدالرحمن الوجيه',
    isLocalGuide: true,
    date: 'منذ 4 سنوات',
    text: 'الله يعين الأطباء، إنهم يؤدون عملاً جبّاراً.',
    image: null,
    avatarBg: '#dff0ea',
    avatarText: '#007A5A',
  },
]
