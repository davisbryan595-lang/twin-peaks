"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    title: "Downtown Minneapolis Office",
    category: "commercial",
    image: "/downtown-office-led-lighting-night.jpg",
  },
  {
    id: 2,
    title: "Modern Home Exterior",
    category: "residential",
    image: "/modern-home-exterior-led-lighting.jpg",
  },
  {
    id: 3,
    title: "Construction Site Progress",
    category: "construction",
    image: "/construction-site-lighting-work.jpg",
  },
  {
    id: 4,
    title: "Commercial Storefront",
    category: "commercial",
    image: "/commercial-storefront-led-display.jpg",
  },
  {
    id: 5,
    title: "Residential Interior",
    category: "residential",
    image: "/home-interior-modern-lighting-design.jpg",
  },
  {
    id: 6,
    title: "Building Installation",
    category: "construction",
    image: "/building-installation-lights-crane.jpg",
  },
]

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)
  const [filter, setFilter] = useState("all")

  const filteredImages = filter === "all" ? galleryImages : galleryImages.filter((img) => img.category === filter)

  return (
    <section id="gallery" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F3F7FA] dark:bg-[#26272B]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-[#26272B] dark:text-white">Our Work in Action</h2>
        <p className="text-center text-[#6B7280] dark:text-[#B0B0B0] mb-12 max-w-2xl mx-auto">
          Showcase of our recent installations and construction projects
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {["all", "commercial", "residential", "construction"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === cat
                  ? "bg-[#3BA4E5] text-white shadow-lg"
                  : "bg-white text-[#6B7280] border border-[#E0E7FF] hover:bg-[#3BA4E5]/10 dark:bg-[#2D2D2D] dark:text-[#B0B0B0] dark:border-[#2D2D2D] dark:hover:bg-[#3BA4E5]/20"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group cursor-pointer relative overflow-hidden rounded-lg bg-white border border-[#E0E7FF] dark:bg-[#1E1E1E] dark:border-transparent hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image)}
            >
              <Image
                src={image.image || "/placeholder.svg"}
                alt={image.title}
                width={400}
                height={400}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                priority={index < 3}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <h3 className="text-lg font-semibold text-white">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
            <div className="relative max-w-4xl w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={32} />
              </button>
              <Image
                src={selectedImage.image || "/placeholder.svg"}
                alt={selectedImage.title}
                width={800}
                height={600}
                className="w-full rounded-lg"
                priority
              />
              <p className="text-white text-center mt-4 text-lg font-semibold">{selectedImage.title}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
