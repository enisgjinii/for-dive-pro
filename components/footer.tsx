import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* Logo and Description */}
          <div className="space-y-6 col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="text-2xl lg:text-3xl font-bold text-slate-900">
                THE FIRST DIVE<br />
                AUGMENTED REALITY<br />
                COMPUTER
              </div>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <div className="w-12 h-12 border-2 border-orange-500 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer">
                <Instagram className="w-5 h-5 text-orange-500 hover:text-white" />
              </div>
              <div className="w-12 h-12 border-2 border-orange-500 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer">
                <Linkedin className="w-5 h-5 text-orange-500 hover:text-white" />
              </div>
              <div className="w-12 h-12 border-2 border-orange-500 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer">
                <Twitter className="w-5 h-5 text-orange-500 hover:text-white" />
              </div>
              <div className="w-12 h-12 border-2 border-orange-500 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 cursor-pointer">
                <Youtube className="w-5 h-5 text-orange-500 hover:text-white" />
              </div>
            </div>
          </div>

          {/* Our Company */}
          <div className="space-y-6">
            <h3 className="font-semibold text-slate-900 text-lg">
              <span className="inline-block w-3 h-3 bg-orange-500 mr-2"></span>
              OUR COMPANY
            </h3>
            <div className="space-y-3 text-sm lg:text-base text-slate-600">
              <div className="hover:text-orange-500 transition-colors cursor-pointer">About us</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Sustainability & Social Responsibility</div>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h3 className="font-semibold text-slate-900 text-lg">
              <span className="inline-block w-3 h-3 bg-orange-500 mr-2"></span>
              CUSTOMER SERVICE
            </h3>
            <div className="space-y-3 text-sm lg:text-base text-slate-600">
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Support Centre</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Order Support</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Warranty information</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Data Management</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Find a dealer</div>
              <div className="hover:text-orange-500 transition-colors cursor-pointer">Downloads</div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <span className="text-slate-600 text-sm">📍</span>
                <div className="text-sm text-slate-600">
                  Dionisiou Aeropagitou 21, 31200 Athens Greece
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-600 text-sm">✉️</span>
                <div className="text-sm text-slate-600">
                  adress@adressdivepro.com
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-600 text-sm">📞</span>
                <div className="text-sm text-slate-600">
                  +30 211224 4566
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-200 pt-8 lg:pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm text-slate-600">
              <a href="#" className="hover:text-orange-500 transition-colors">
                PRIVACY AND TERMS
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors">
                COOKIES PREFERENCES
              </a>
            </div>
            <div className="text-sm text-slate-600 text-right">
              <div>© 2025 DIVE PRO. ALL RIGHTS RESERVED</div>
              <div className="mt-1">
                DESIGNED BY 2YOU.K DEVELOPED BY ____
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}