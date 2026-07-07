import type { Metadata } from 'next'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import './globals.css'

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'هيئة مستشفى مأرب العام',
  description: 'خدمات طبية ورعاية صحية للمراجعين والمرضى في مأرب',
  keywords: 'مستشفى مأرب، رعاية صحية، اليمن، طوارئ، عيادات',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={arabicFont.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
