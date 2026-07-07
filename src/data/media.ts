export type MediaItem = {
  id: string
  title: string
  image: string | null
  imageStatus: 'ready' | 'weak' | 'missing'
  date: string | null
  sourceNote: string
}

export const mediaItems: MediaItem[] = [
  {
    id: 'governor-visit',
    title: 'وكيلا محافظة مأرب يزوران المستشفيات ويقدمان عيديات للمرضى',
    image: '/assets/news/news-governor-visit.jpg',
    imageStatus: 'ready',
    date: '2024-04-10',
    sourceNote: 'marib.hospital raw_pages — 87.2KB, 3/5',
  },
  {
    id: 'ceo-meeting',
    title: 'نائب رئيس الهيئة يلتقي مع مدير مؤسسة بناء للتنمية',
    image: '/assets/news/news-ceo-meeting.jpg',
    imageStatus: 'ready',
    date: '2022-05-25',
    sourceNote: 'marib.hospital.txt — 98.2KB, 3/5',
  },
  {
    id: 'who-visit',
    title: 'وفد من منظمة الصحة العالمية يزور هيئة مستشفى مأرب',
    image: '/assets/news/news-who-visit.jpg',
    imageStatus: 'weak',
    date: '2022-05-24',
    sourceNote: 'marib.hospital.txt — 43.8KB, 2/5 — weak',
  },
]
