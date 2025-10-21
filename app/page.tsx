import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { WhySection } from "@/components/why-section"
import { UniversitiesSection } from "@/components/universities-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ApplicationForm } from "@/components/application-form"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <main className="min-h-screen container mx-auto ">
        <StatsSection />
        <AboutSection />
        <ServicesSection />
        <WhySection />
        <UniversitiesSection />
        <TestimonialsSection />
        <ApplicationForm />
        <ContactSection />
      </main>
    </>
  )
}
