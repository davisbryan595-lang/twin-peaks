"use client"

import { useEffect, useState } from "react"

const stats = [
  { value: 500, label: "Installations", suffix: "+" },
  { value: 100, label: "All-Season", suffix: "%" },
  { value: 25, label: "Years Experience", suffix: "+" },
  { value: 1000, label: "Happy Clients", suffix: "+" },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const increment = target / 50
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 30)
    return () => clearInterval(timer)
  }, [target])

  return (
    <>
      {count}
      {suffix}
    </>
  )
}

export function TrustBanner() {
  return (
    <section className="bg-[#F3F7FA] dark:bg-[#26272B] py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg border border-[#3BA4E5]/20 hover:border-[#3BA4E5] transition-all hover:bg-[#3BA4E5]/5"
            >
              <div className="text-3xl sm:text-4xl font-bold text-[#3BA4E5] mb-2">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm sm:text-base text-[#26272B] dark:text-[#F3F7FA]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
