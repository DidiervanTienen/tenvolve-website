import HeroSection from '../components/HeroSection'
import TrustSection from '../components/TrustSection'
import ServicesSection from '../components/ServicesSection'
import WorkflowSection from '../components/WorkflowSection'
import DashboardSection from '../components/DashboardSection'
import AboutSection from '../components/AboutSection'
import CTASection from '../components/CTASection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <WorkflowSection />
      <DashboardSection />
      <AboutSection />
      <CTASection />
    </main>
  )
}
