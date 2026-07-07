import { googleReviews } from '@/data/googleReviews'
import GoogleReviewCard from '@/components/ui/GoogleReviewCard'

function StarRating() {
  return (
    <span className="flex items-center gap-0.5" aria-label="4.2 من 5 نجوم">
      {[1, 2, 3, 4].map((s) => (
        <svg key={s} viewBox="0 0 20 20" width="18" height="18" fill="#F59E0B" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      {/* Half star for 4.2 */}
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <defs>
          <linearGradient id="half-star">
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#D1D5DB" />
          </linearGradient>
        </defs>
        <path
          fill="url(#half-star)"
          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
        />
      </svg>
    </span>
  )
}

export default function GoogleReviewsSection() {
  return (
    <section
      id="google-reviews"
      className="bg-[#F7FAF9] py-14 overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      {/* Header */}
      <div className="container mx-auto px-4 max-w-7xl mb-10 text-center">
        <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
          آراء المراجعين
        </p>
        <h2
          id="reviews-heading"
          className="text-2xl sm:text-3xl font-bold text-[#17324D] mb-4"
        >
          ماذا يقول المرضى والزوار
        </h2>
        <div className="inline-flex items-center gap-2.5 bg-white rounded-full px-5 py-2.5 shadow-[0_2px_8px_rgba(0,122,90,0.08)] border border-[rgba(0,0,0,0.05)]">
          <StarRating />
          <span className="text-lg font-bold text-[#17324D] tabular-nums">4.2</span>
          <span className="text-xs text-[#667085]">من 128 تقييم</span>
        </div>
      </div>

      {/* Carousel — dir=ltr so the flex track animates left consistently */}
      <div
        className="marquee-wrapper overflow-x-hidden"
        dir="ltr"
        role="region"
        aria-label="تقييمات المراجعين"
      >
        <div className="marquee-track flex gap-4 px-4 w-max">
          {googleReviews.map((review) => (
            <GoogleReviewCard key={review.id} review={review} />
          ))}
          {/* Duplicate set for seamless loop */}
          {googleReviews.map((review) => (
            <GoogleReviewCard
              key={`dup-${review.id}`}
              review={review}
              ariaHidden
            />
          ))}
        </div>
      </div>

      {/* Source note */}
      <p className="text-center text-xs text-[#667085]/70 mt-8 px-4">
        تقييمات منشورة على Google Maps — هيئة مستشفى مأرب العام
      </p>
    </section>
  )
}
