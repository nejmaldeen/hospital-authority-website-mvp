import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AdminDemoDashboard from '@/components/sections/AdminDemoDashboard'

export const metadata: Metadata = {
  title: 'لوحة متابعة الطلبات التجريبية | هيئة مستشفى مأرب العام',
  description: 'نموذج تجريبي لتنظيم طلبات المراجعين والاستفسارات العامة — للمراجعة الداخلية فقط.',
  robots: { index: false, follow: false },
}

export default function AdminDemoPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="pt-[72px]">
        <AdminDemoDashboard />
      </main>
      <Footer />
    </>
  )
}
