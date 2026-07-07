import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="leadership-heading"
          eyebrow="القيادة"
          title="كلمة رئيس الهيئة"
        />

        {/* Chairman portrait — 1875×839 landscape image with Arabic text overlay built in */}
        <div className="max-w-4xl mx-auto">
          <div
            className="relative w-full overflow-hidden rounded-2xl border border-[rgba(0,122,90,0.12)] shadow-[0_4px_32px_rgba(0,122,90,0.10)]"
            style={{ aspectRatio: '1875 / 839' }}
          >
            <Image
              src="/assets-next/leadership/chairman-message.png"
              alt="رئيس هيئة مستشفى مأرب العام"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 896px"
              className="object-cover object-center"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
