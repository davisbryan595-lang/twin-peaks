"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const services = [
  {
    title: "Commercial Lighting",
    description: "Professional LED installations for office buildings and commercial spaces",
    image: "/commercial-office-lighting-professional.jpg",
    icon: "🏢",
  },
  {
    title: "Residential Lighting",
    description: "Elegant and efficient lighting solutions for your home",
    image: "/residential-home-lighting.jpg",
    icon: "🏠",
  },
  {
    title: "All-Season Installs",
    description: "Permit-ready installations certified for all weather conditions",
    image: "/construction-installation-process.jpg",
    icon: "✓",
  },
  {
    title: "Full Construction",
    description: "Complete construction services beyond just lighting",
    image: "/construction-work-site.jpg",
    icon: "🔨",
  },
]

export function ServicesCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % services.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay])

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + services.length) % services.length)
    setIsAutoPlay(false)
  }

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % services.length)
    setIsAutoPlay(false)
  }

  return (
    <section id="services" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F3F7FA] dark:bg-[#1E1E1E]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-[#26272B] dark:text-[#F3F7FA]">
          Our Services
        </h2>
        <p className="text-center text-[#6B7280] dark:text-[#B0B0B0] mb-12 max-w-2xl mx-auto">
          Comprehensive lighting and construction solutions tailored to your needs
        </p>

        <div className="relative">
          {/* Carousel */}
          <div className="relative h-96 sm:h-[500px] rounded-xl overflow-hidden bg-white dark:bg-[#2D2D2D] shadow-xl">
            {services.map((service, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === current ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  {/* Image */}
                  <div className="relative hidden md:block">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover"
                      priority={index === current}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-[#26272B] dark:text-[#F3F7FA]">
                      {service.title}
                    </h3>
                    <p className="text-lg text-[#6B7280] dark:text-[#B0B0B0] mb-6">{service.description}</p>
                    <a
                      href="#contact"
                      className="w-fit px-8 py-3 bg-[#3BA4E5] text-white rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              className="p-2 bg-[#3BA4E5] text-white rounded-full hover:shadow-lg transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrent(index)
                    setIsAutoPlay(false)
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === current ? "bg-[#3BA4E5] w-8" : "bg-[#E0E7FF] dark:bg-[#2D2D2D] w-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 bg-[#3BA4E5] text-white rounded-full hover:shadow-lg transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
