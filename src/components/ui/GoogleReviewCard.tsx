import Image from 'next/image'
import type { GoogleReview } from '@/data/googleReviews'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
      <path
        d="M8 1.5l1.545 3.13 3.455.503-2.5 2.435.59 3.44L8 9.375l-3.09 1.633.59-3.44L3 5.133l3.455-.503L8 1.5z"
        fill={filled ? '#F59E0B' : '#E5E7EB'}
        stroke={filled ? '#F59E0B' : '#E5E7EB'}
        strokeWidth="0.5"
      />
    </svg>
  )
}

function AvatarInitial({ name, bg, color }: { name: string; bg: string; color: string }) {
  const initial = name.trim().charAt(0).toUpperCase()
  return (
    <span
      className="flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold shrink-0"
      style={{ backgroundColor: bg, color }}
      aria-hidden="true"
    >
      {initial}
    </span>
  )
}

type Props = {
  review: GoogleReview
  ariaHidden?: boolean
}

export default function GoogleReviewCard({ review, ariaHidden }: Props) {
  const { name, isLocalGuide, date, text, image, avatarBg, avatarText } = review

  return (
    <article
      className="w-[300px] shrink-0 rounded-2xl bg-white p-5 flex flex-col gap-3
        border border-[rgba(0,0,0,0.06)]
        shadow-[0_2px_8px_rgba(0,122,90,0.06)]
        hover:shadow-[0_6px_20px_rgba(0,122,90,0.12)]
        transition-shadow duration-200 motion-reduce:transition-none"
      dir="rtl"
      aria-hidden={ariaHidden ? 'true' : undefined}
    >
      {/* Reviewer header */}
      <div className="flex items-center gap-3">
        {image ? (
          <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
            <Image src={image} alt={name} fill className="object-cover" />
          </div>
        ) : (
          <AvatarInitial name={name} bg={avatarBg} color={avatarText} />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#17324D] leading-tight truncate">{name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <StarIcon key={s} filled={s <= 5} />
            ))}
          </div>
        </div>
      </div>

      {/* Review text */}
      <p className="text-sm text-[#374151] leading-relaxed line-clamp-4 flex-1">{text}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-[rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-1.5">
          <GoogleIcon />
          <span className="text-xs text-[#667085]">Google</span>
        </div>
        <span className="text-xs text-[#667085]">
          {isLocalGuide && <span className="text-[#007A5A] font-medium">دليل محلي · </span>}
          {date}
        </span>
      </div>
    </article>
  )
}
