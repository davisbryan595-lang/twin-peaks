import { Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#26272B] text-[#F3F7FA] py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-[#3BA4E5]">Twin Peaks</h3>
            <p className="text-sm text-[#B0B0B0]">Professional lighting and construction services across Minnesota</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#B0B0B0]">
              <li>
                <a href="#home" className="hover:text-[#3BA4E5]">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#3BA4E5]">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#3BA4E5]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#3BA4E5]">
                  Pricing
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-[#B0B0B0]">
              <li>
                <a href="tel:612-704-5844" className="hover:text-[#3BA4E5] inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#3BA4E5] icon-animate" />612-704-5844
                </a>
              </li>
              <li>
                <a href="mailto:office@twinpeaksconstructions.com" className="hover:text-[#3BA4E5] inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#3BA4E5] icon-animate" />Email Us
                </a>
              </li>
              <li>Mon - Fri: 7AM - 6PM</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Service Areas</h4>
            <p className="text-sm text-[#B0B0B0]">Lighting, Wisconsin</p>
            <p className="text-sm text-[#B0B0B0]">All of Minnesota</p>
          </div>
        </div>

        <div className="border-t border-[#3BA4E5]/20 pt-8 text-center text-sm text-[#B0B0B0]">
          <p>© 2025 Twin Peaks Construction & Lighting. All rights reserved.</p>
          <p className="mt-2">Licensed • Insured • Permit Experts</p>
        </div>
      </div>
    </footer>
  )
}
