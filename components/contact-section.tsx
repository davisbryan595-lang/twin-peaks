"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "lighting",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", projectType: "lighting", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F3F7FA] dark:bg-[#1E1E1E]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-[#26272B] dark:text-[#F3F7FA]">
          Let's Light Up Your Project
        </h2>
        <p className="text-center text-[#6B7280] dark:text-[#B0B0B0] mb-16 max-w-2xl mx-auto">
          Ready to start your next lighting or construction project? Get in touch today!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="molten-glass space-y-8 p-6 sm:p-8 rounded-2xl ring-1 ring-[#E0E7FF]/50 dark:ring-white/10">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Phone className="w-6 h-6 text-[#3BA4E5] icon-animate icon-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-[#26272B] dark:text-[#F3F7FA]">Phone</h3>
                <a href="tel:612-704-5844" className="text-[#3BA4E5] hover:underline">
                  612-704-5844
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-[#3BA4E5] icon-animate icon-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-[#26272B] dark:text-[#F3F7FA]">Email</h3>
                <a href="mailto:office@twinpeaksconstructions.com" className="text-[#3BA4E5] hover:underline">
                  office@twinpeaksconstructions.com
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <MapPin className="w-6 h-6 text-[#3BA4E5] icon-animate icon-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-[#26272B] dark:text-[#F3F7FA]">Hours</h3>
                <p className="text-[#6B7280] dark:text-[#B0B0B0]">Mon - Fri: 7:00 AM - 6:00 PM</p>
                <p className="text-[#6B7280] dark:text-[#B0B0B0]">Sat - Sun: By Appointment</p>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E0E7FF] dark:border-[#2D2D2D]">
              <h3 className="font-semibold text-[#26272B] dark:text-[#F3F7FA] mb-4">Follow Us</h3>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61581762690908"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-[#3BA4E5] text-white rounded-lg hover:shadow-lg transition-all gap-2"
                  aria-label="Follow us on Facebook"
                >
                  <svg
                    className="icon-animate icon-pulse w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.34 2 1.86 6.48 1.86 12.07c0 4.99 3.66 9.12 8.44 9.88v-6.99H8.24v-2.89h4.06V9.41c0-4.02 2.39-6.23 6.04-6.23 1.75 0 3.6.31 3.6.31v3.95h-2.02c-1.99 0-2.6 1.23-2.6 2.49v3.01h4.43l-.71 2.89h-3.72v6.99c4.78-.76 8.44-4.89 8.44-9.88z" />
                  </svg>
                  <span className="sr-only">Facebook</span>
                  <span className="hidden sm:inline">Facebook</span>
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 bg-gradient-to-r from-pink-500 via-yellow-400 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all gap-2"
                  aria-label="Follow us on Instagram"
                >
                  <svg
                    className="icon-animate w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span className="sr-only">Instagram</span>
                  <span className="hidden sm:inline">Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 molten-glass p-6 sm:p-8 rounded-2xl ring-1 ring-[#E0E7FF]/50 dark:ring-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white/70 dark:bg-[#26272B]/60 backdrop-blur-sm border border-[#E0E7FF] dark:border-[#3D3D3D] rounded-lg text-[#26272B] dark:text-[#F3F7FA] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#3BA4E5]"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white/70 dark:bg-[#26272B]/60 backdrop-blur-sm border border-[#E0E7FF] dark:border-[#3D3D3D] rounded-lg text-[#26272B] dark:text-[#F3F7FA] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#3BA4E5]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white/70 dark:bg-[#26272B]/60 backdrop-blur-sm border border-[#E0E7FF] dark:border-[#3D3D3D] rounded-lg text-[#26272B] dark:text-[#F3F7FA] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#3BA4E5]"
                />
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="px-4 py-3 bg-white/70 dark:bg-[#26272B]/60 backdrop-blur-sm border border-[#E0E7FF] dark:border-[#3D3D3D] rounded-lg text-[#26272B] dark:text-[#F3F7FA] focus:outline-none focus:ring-2 focus:ring-[#3BA4E5]"
                >
                  <option value="lighting">Lighting Project</option>
                  <option value="construction">Construction Work</option>
                  <option value="both">Both Services</option>
                </select>
              </div>

              <textarea
                name="message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-white dark:bg-[#2D2D2D] border border-[#E0E7FF] dark:border-[#3D3D3D] rounded-lg text-[#26272B] dark:text-[#F3F7FA] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#3BA4E5]"
                required
              />

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-3 bg-[#3BA4E5] text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
              >
                {submitted ? "✓ Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
