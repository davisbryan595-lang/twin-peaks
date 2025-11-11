"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Menu, X, Moon, Sun } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldBeDark = storedTheme === "dark" || (!storedTheme && prefersDark)
    setIsDark(shouldBeDark)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)

    if (newIsDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const navLinks = ["Home", "Services", "Gallery", "Pricing", "About", "Contact"]

  // Don't render until hydrated to prevent mismatch
  if (!mounted) {
    return null
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? "bg-[#26272B]/80 backdrop-blur-xl shadow-lg border-b border-white/5"
            : "bg-[#F3F7FA]/80 backdrop-blur-xl shadow-lg border-b border-[#E0E7FF]/80"
          : isDark
            ? "bg-[#26272B]/60 backdrop-blur-xl border-b border-white/5"
            : "bg-[#F3F7FA]/70 backdrop-blur-xl border-b border-[#E0E7FF]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 flex items-center gap-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twinpeaks-removebg-preview-9Zp5WYDJaVOuIZ9aF48UnyqvuNmrbR.png"
              alt="Twin Peaks"
              width={50}
              height={50}
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <p className="text-lg font-bold text-[#3BA4E5]">TWIN PEAKS</p>
              <p className={`text-xs ${isDark ? "text-[#F3F7FA]" : "text-[#26272B]"}`}>Construction</p>
            </div>
          </a>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-medium transition-colors hover:text-[#3BA4E5] ${
                  isDark ? "text-[#F3F7FA]" : "text-[#26272B]"
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA and theme toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${
                isDark
                  ? "bg-[#3BA4E5]/20 hover:bg-[#3BA4E5]/30 text-[#3BA4E5]"
                  : "bg-[#3BA4E5]/10 hover:bg-[#3BA4E5]/20 text-[#3BA4E5]"
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              href="tel:612-704-5844"
              className="hidden sm:block px-6 py-2 bg-[#3BA4E5] text-white rounded-full font-semibold hover:shadow-lg hover:shadow-[#3BA4E5]/50 transition-all"
            >
              Get Quote
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 ${isDark ? "text-[#F3F7FA]" : "text-[#26272B]"}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className={`md:hidden pb-4 border-t ${isDark ? "border-[#3BA4E5]/20" : "border-[#E0E7FF]"}`}>
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`block px-4 py-2 font-medium transition-colors hover:text-[#3BA4E5] ${
                  isDark ? "text-[#F3F7FA]" : "text-[#26272B]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="tel:612-704-5844"
              className="block mx-4 mt-4 px-6 py-2 bg-[#3BA4E5] text-white text-center rounded-full font-semibold"
            >
              Call Now
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
