"use client"

import { CheckCircle2 } from "lucide-react"

const pricingTiers = [
  {
    name: "Residential Lighting",
    price: "$850",
    period: "Starting at",
    features: [
      "Up to 10 fixtures",
      "Permit included",
      "Free design consult",
      "Professional installation",
      "Warranty included",
    ],
    cta: "Book Now",
  },
  {
    name: "Commercial Lighting",
    price: "Custom",
    period: "Quote",
    features: [
      "Full permitting",
      "All-season certified",
      "Energy audit included",
      "Large-scale installations",
      "5-year warranty",
    ],
    cta: "Get Quote",
    featured: true,
  },
  {
    name: "Construction Add-Ons",
    price: "$95",
    period: "Per hour",
    features: [
      "Carpentry services",
      "Drywall work",
      "Framing & demolition",
      "Fully insured crew",
      "Project-based pricing",
    ],
    cta: "Contact Us",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F3F7FA] dark:bg-[#1E1E1E]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-[#26272B] dark:text-[#F3F7FA]">
          Transparent Pricing
        </h2>
        <p className="text-center text-[#6B7280] dark:text-[#B0B0B0] mb-16 max-w-2xl mx-auto">
          No surprises. Quality work at fair prices.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`rounded-xl p-8 transition-all duration-300 hover:scale-105 ${
                tier.featured
                  ? "bg-[#3BA4E5] text-white shadow-2xl scale-105"
                  : "bg-white dark:bg-[#2D2D2D] text-[#26272B] dark:text-[#F3F7FA] border-2 border-[#E0E7FF] dark:border-[#2D2D2D]"
              }`}
            >
              <h3
                className={`text-2xl font-bold mb-2 ${tier.featured ? "text-white" : "text-[#26272B] dark:text-[#F3F7FA]"}`}
              >
                {tier.name}
              </h3>
              <div className="mb-6">
                <span className={`text-sm ${tier.featured ? "text-blue-100" : "text-[#6B7280] dark:text-[#B0B0B0]"}`}>
                  {tier.period}
                </span>
                <div className="text-4xl font-bold mt-2">{tier.price}</div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full py-3 rounded-lg font-semibold text-center transition-all ${
                  tier.featured ? "bg-white text-[#3BA4E5] hover:shadow-lg" : "bg-[#3BA4E5] text-white hover:shadow-lg"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Savings banner */}
        <div className="mt-16 bg-gradient-to-r from-[#3BA4E5]/10 to-[#1B4965]/10 dark:from-[#3BA4E5]/20 dark:to-[#1B4965]/20 rounded-xl p-8 text-center border border-[#3BA4E5]/20">
          <p className="text-xl text-[#26272B] dark:text-[#F3F7FA]">
            <span className="font-bold text-3xl text-[#3BA4E5]">22%</span> Average Savings vs Industry Standard
          </p>
          <p className="text-[#6B7280] dark:text-[#B0B0B0] mt-2">
            When you choose Twin Peaks for energy-efficient lighting solutions
          </p>
        </div>
      </div>
    </section>
  )
}
