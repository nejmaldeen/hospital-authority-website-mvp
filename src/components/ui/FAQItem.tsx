'use client'

import { useState } from 'react'
import type { FAQItem as FAQItemType } from '@/data/site'

export default function FAQItem({
  item,
}: {
  item: FAQItemType
}) {
  const [isOpen, setIsOpen] = useState(false)
  const contentId = `faq-answer-${item.id}`
  const buttonId = `faq-question-${item.id}`

  return (
    <div className="border-b border-[rgba(0,0,0,0.07)] last:border-b-0">
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-4 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E9F8C] focus-visible:ring-offset-2 rounded-sm"
      >
        <span className="font-semibold text-[#17324D] text-sm leading-snug">
          {item.question}
        </span>
        {/* Chevron icon */}
        <span
          aria-hidden="true"
          className={[
            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
            'bg-[#edf7f4] text-[#0E9F8C]',
            'transition-transform duration-200 motion-reduce:transition-none',
            isOpen ? 'rotate-180' : 'rotate-0',
          ].join(' ')}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 4l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Collapsible answer */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className={[
          'overflow-hidden transition-[max-height,opacity] duration-200 ease-in-out motion-reduce:transition-none',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <p className="pb-4 text-sm text-[#667085] leading-relaxed text-right">
          {item.answer}
        </p>
      </div>
    </div>
  )
}
