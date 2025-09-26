"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { User, MapPin, Menu, X } from "lucide-react"

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-xl text-white">
            <span className="font-light">dive</span>
            <span className="font-bold">PRO</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
            <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide">
              FEATURES
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide">
              APPLICATION
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide">
              ABOUT US
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide">
              BLOG
            </a>
            <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide">
              CONTACT
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white w-8 h-8">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white w-8 h-8">
              <MapPin className="h-4 w-4" />
            </Button>
            <Button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-4 lg:px-5 py-2 rounded-full text-sm font-medium ml-2">
              Preorder now →
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-white/80 hover:text-white hover:bg-white/5"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col space-y-4 pt-4">
              {/* Mobile Navigation Links */}
              <div className="flex flex-col space-y-3">
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  FEATURES
                </a>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  APPLICATION
                </a>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  ABOUT US
                </a>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  BLOG
                </a>
                <a
                  href="#"
                  className="text-white/90 hover:text-white transition-colors text-sm font-normal tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  CONTACT
                </a>
              </div>

              {/* Mobile Action Buttons */}
              <div className="flex items-center space-x-3 pt-2">
                <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white w-10 h-10">
                  <User className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white w-10 h-10">
                  <MapPin className="h-4 w-4" />
                </Button>
                <Button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-6 py-2 rounded-full text-sm font-medium flex-1">
                  Preorder now →
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
