import { faqItems } from '@/data/site'
import SectionHeader from '@/components/ui/SectionHeader'
import FAQItem from '@/components/ui/FAQItem'

export default function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="faq-heading"
          eyebrow="استفساراتك"
          title="أسئلة شائعة"
          subtitle="إجابات مختصرة على الأسئلة التي قد يحتاجها المراجع قبل الزيارة."
        />

        <div className="max-w-2xl mx-auto rounded-2xl bg-white border border-[rgba(0,0,0,0.07)] px-6 divide-y-0">
          {faqItems.map((item) => (
            <FAQItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
