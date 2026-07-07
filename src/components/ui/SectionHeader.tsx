interface SectionHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  /** Forwarded to the h2 element — use with aria-labelledby on the parent section */
  headingId?: string
  /** Extra Tailwind classes on the wrapper div */
  className?: string
}

export default function SectionHeader({
  title,
  subtitle,
  eyebrow,
  headingId,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`text-center mb-10 ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-widest text-[#0E9F8C] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="text-2xl sm:text-3xl font-bold text-[#17324D] leading-snug"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[#667085] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
