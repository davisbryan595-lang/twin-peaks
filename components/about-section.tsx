export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F3F7FA] dark:bg-[#26272B]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-[#26272B] dark:text-white">About Twin Peaks</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-[#3BA4E5] mb-4">Where Lighting Meets Craftsmanship</h3>
            <p className="text-lg text-[#6B7280] dark:text-[#B0B0B0] mb-6">
              Twin Peaks Constructions specializes in premium lighting solutions for commercial and residential projects
              throughout Minnesota. Our expertise spans from permit-ready installations to full construction services.
            </p>
            <p className="text-lg text-[#6B7280] dark:text-[#B0B0B0]">
              With over 25 years of combined experience and 500+ successful installations, we've built a reputation for
              excellence, reliability, and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#3BA4E5]/10 rounded-lg p-4 sm:p-6 border border-[#3BA4E5]/30">
              <div className="text-2xl sm:text-4xl font-bold text-[#3BA4E5] mb-2 leading-tight break-words">Licensed</div>
              <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#B0B0B0]">& Fully Insured</p>
            </div>
            <div className="bg-[#3BA4E5]/10 rounded-lg p-4 sm:p-6 border border-[#3BA4E5]/30">
              <div className="text-2xl sm:text-4xl font-bold text-[#3BA4E5] mb-2 leading-tight break-words">Permit</div>
              <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#B0B0B0]">Experts</p>
            </div>
            <div className="bg-[#3BA4E5]/10 rounded-lg p-4 sm:p-6 border border-[#3BA4E5]/30">
              <div className="text-2xl sm:text-4xl font-bold text-[#3BA4E5] mb-2 leading-tight break-words">All-Season</div>
              <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#B0B0B0]">Certified</p>
            </div>
            <div className="bg-[#3BA4E5]/10 rounded-lg p-4 sm:p-6 border border-[#3BA4E5]/30">
              <div className="text-2xl sm:text-4xl font-bold text-[#3BA4E5] mb-2 leading-tight break-words">Minnesota</div>
              <p className="text-sm sm:text-base text-[#6B7280] dark:text-[#B0B0B0]">Wide Service</p>
            </div>
          </div>
        </div>

        {/* Service areas */}
        <div className="bg-[#3BA4E5]/5 rounded-xl p-12 border border-[#3BA4E5]/20">
          <h3 className="text-2xl font-bold text-[#26272B] dark:text-white mb-6">Service Areas</h3>
          <p className="text-lg text-[#6B7280] dark:text-[#B0B0B0] mb-4">
            We proudly serve Lighting, Wisconsin and all of Minnesota with exceptional construction and lighting
            services.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#26272B] dark:text-[#F3F7FA]">
            <div>
              <p className="font-semibold mb-2">Primary Service Area:</p>
              <p>Lighting, Wisconsin & Surrounding Region</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Expanded Coverage:</p>
              <p>All of Minnesota & Border States</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
