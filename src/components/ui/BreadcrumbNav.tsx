import Link from 'next/link'

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function BreadcrumbNav({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسار التنقل" className="mb-4">
      <ol className="flex items-center gap-2 text-sm text-white/60 flex-wrap">
        {items.flatMap((item, i) => {
          const li = (
            <li
              key={item.label}
              aria-current={!item.href ? 'page' : undefined}
              className={!item.href ? 'text-white/90' : undefined}
            >
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-white/90 transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ) : (
                item.label
              )}
            </li>
          )
          if (i === 0) return [li]
          const sep = (
            <li key={`sep-${i}`} aria-hidden="true" className="text-white/40">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M8 3L5 6l3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </li>
          )
          return [sep, li]
        })}
      </ol>
    </nav>
  )
}
