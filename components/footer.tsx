export function Footer() {
  return (
    <footer className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Simple dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-blue-900/70 to-blue-800/50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 lg:mb-16">
          <div className="space-y-6 col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="text-2xl lg:text-3xl text-white">
                <span className="font-light">dive</span>
                <span className="font-bold text-cyan-400">PRO</span>
              </div>
              <p className="text-white/80 text-sm lg:text-base leading-relaxed max-w-sm">
                Pioneering underwater technology for the next generation of divers. Dive smarter, sea better, stay safer.
              </p>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <span className="text-white text-sm">f</span>
              </div>
              <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <span className="text-white text-sm">t</span>
              </div>
              <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer">
                <span className="text-white text-sm">in</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-semibold text-white text-lg">Products</h3>
            <div className="space-y-3 text-sm lg:text-base text-white/70">
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">AR Dive Masks</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Vitals Monitoring</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Safety Systems</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Mobile App</div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-semibold text-white text-lg">Support</h3>
            <div className="space-y-3 text-sm lg:text-base text-white/70">
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Documentation</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Training</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Service Centers</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Warranty</div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-semibold text-white text-lg">Company</h3>
            <div className="space-y-3 text-sm lg:text-base text-white/70">
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">About Us</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Careers</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Press</div>
              <div className="hover:text-cyan-400 transition-colors cursor-pointer">Contact</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 lg:pt-12 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
          <div className="text-sm lg:text-base text-white/60 text-center lg:text-left">
            © 2025 divePRO. All rights reserved.
          </div>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm lg:text-base text-white/60">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
