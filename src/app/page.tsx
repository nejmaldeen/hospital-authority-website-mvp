import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import QuickAccessCenter from '@/components/sections/QuickAccessCenter'
import RequestFormSection from '@/components/sections/RequestFormSection'
import PatientPathsSection from '@/components/sections/PatientPathsSection'
import EmergencyStripSection from '@/components/sections/EmergencyStripSection'
import ClinicsPreviewSection from '@/components/sections/ClinicsPreviewSection'
import SpecialistsPreviewSection from '@/components/sections/SpecialistsPreviewSection'
import DepartmentsPreviewSection from '@/components/sections/DepartmentsPreviewSection'
import PatientGuideSection from '@/components/sections/PatientGuideSection'
import EServicesSection from '@/components/sections/EServicesSection'
import GoogleReviewsSection from '@/components/sections/GoogleReviewsSection'
import NewsPreviewSection from '@/components/sections/NewsPreviewSection'
import AboutPreviewSection from '@/components/sections/AboutPreviewSection'
import LeadershipSection from '@/components/sections/LeadershipSection'
import FAQSection from '@/components/sections/FAQSection'

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <QuickAccessCenter />
        <RequestFormSection />
        <PatientPathsSection />
        <EmergencyStripSection />
        <ClinicsPreviewSection />
        <SpecialistsPreviewSection />
        <DepartmentsPreviewSection />
        <PatientGuideSection />
        <EServicesSection />
        <GoogleReviewsSection />
        <NewsPreviewSection />
        <AboutPreviewSection />
        <LeadershipSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
