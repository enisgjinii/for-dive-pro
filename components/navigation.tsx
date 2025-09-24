import { Button } from "@/components/ui/button"
import { User, MapPin } from "lucide-react"

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl text-white">
            <span className="font-light">dive</span>
            <span className="font-bold">PRO</span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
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

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/5 w-8 h-8">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/5 w-8 h-8">
              <MapPin className="h-4 w-4" />
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-medium ml-2">
              Preorder now →
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
