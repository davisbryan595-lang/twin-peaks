"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export function HeroSection() {
  const [videoError, setVideoError] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)

    // Listen for theme changes
    const handleThemeChange = () => {
      setIsDark(document.documentElement.classList.contains("dark"))
    }

    const observer = new MutationObserver(handleThemeChange)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Premium HD Hero Background Image */}
      <Image
        src="/premium-construction-lighting-services-modern-buil.jpg"
        alt="Twin Peaks Construction Lighting Services"
        fill
        priority
        quality={90}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className={`absolute inset-0 ${isDark ? "bg-black/60" : "bg-black/40"}`} />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center">
        <div className="animate-fade-in-up space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white drop-shadow-lg">
            <span className="text-[#3BA4E5]">TWIN PEAKS</span>
            <br />
            CONSTRUCTIONS
          </h1>
          <p className="text-xl sm:text-2xl text-[#F3F7FA] max-w-2xl mx-auto font-light">
            Commercial & Residential Lighting Experts
          </p>
          <p className="text-lg sm:text-xl text-[#E0E7FF] max-w-3xl mx-auto">
            Permit-Ready, All-Season Lighting + Full Construction Services Across Minnesota
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a
              href="#gallery"
              className="px-8 py-4 bg-[#26272B] text-white rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105"
            >
              View Gallery
            </a>
            <a
              href="tel:612-704-5844"
              className="px-8 py-4 bg-[#3BA4E5] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#3BA4E5]/60 transition-all hover:scale-105"
            >
              Call Now: 612-704-5844
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
