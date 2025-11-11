"use client"

import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrustBanner } from "@/components/trust-banner"
import { ServicesCarousel } from "@/components/services-carousel"
import { GallerySection } from "@/components/gallery-section"
import { PricingSection } from "@/components/pricing-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <HeroSection />
        <TrustBanner />
        <ServicesCarousel />
        <GallerySection />
        <PricingSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
