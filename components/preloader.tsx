"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Image from "next/image"

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 90) return prev + Math.random() * 30
        return prev
      })
    }, 300)

    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#F3F7FA] to-[#E8F0F7]">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#3BA4E5_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        {/* Glowing logo container */}
        <div className="relative mb-8">
          <div className="glow-pulse relative h-32 w-32 rounded-full border-2 border-[#3BA4E5] flex items-center justify-center bg-white/50 backdrop-blur-sm">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/twinpeaks-removebg-preview-9Zp5WYDJaVOuIZ9aF48UnyqvuNmrbR.png"
              alt="Twin Peaks Logo"
              width={120}
              height={120}
              className="drop-shadow-lg"
              priority
            />
          </div>

          {/* Animated sparks */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 bg-[#3BA4E5] rounded-full spark-float"
              style={
                {
                  left: "50%",
                  top: "50%",
                  "--tx": `${Math.cos((i / 8) * Math.PI * 2) * 100}px`,
                  "--ty": `${Math.sin((i / 8) * Math.PI * 2) * 100}px`,
                  animationDelay: `${i * 0.1}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Loading text */}
        <h2 className="mb-8 text-2xl font-bold text-[#26272B]">Powering Up Your Vision</h2>

        {/* Progress bar */}
        <div className="relative w-64 h-2 bg-[#E0E7FF] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#3BA4E5] to-[#1B4965] progress-fill transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="mt-4 text-sm text-[#6B7280]">{Math.floor(Math.min(progress, 100))}%</p>
      </div>
    </div>
  )
}
