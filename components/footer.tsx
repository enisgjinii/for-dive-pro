export function Footer() {
  return (
    <footer className="bg-card/30 border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="text-2xl font-bold text-primary">SeaBeyond</div>
            <p className="text-muted-foreground text-pretty">
              Pioneering underwater technology for the next generation of divers.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Products</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>Dive Computers</div>
              <div>Underwater Cameras</div>
              <div>Safety Equipment</div>
              <div>Accessories</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>Documentation</div>
              <div>Training</div>
              <div>Service Centers</div>
              <div>Warranty</div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Company</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>About Us</div>
              <div>Careers</div>
              <div>Press</div>
              <div>Contact</div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted-foreground">© 2025 SeaBeyond. All rights reserved.</div>
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
