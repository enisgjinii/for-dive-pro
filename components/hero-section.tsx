import { DiveproMaskCanvas } from './DiveproMaskCanvas'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/DivePRO.jpg)',
        }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="container mx-auto px-6 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
              Dive Smarter. Sea Better. Stay Safer.
            </h1>
            <p className="text-lg text-white/80 max-w-lg">
              Your vitals, dive data & insights seamlessly projected, without breaking your flow.
              <br />
              Always visible. Never in your way.
            </p>
          </div>

          <div className="relative flex items-center justify-center min-h-[400px]">
            {/* 3D Model Canvas */}
            <div className="w-full max-w-2xl h-[400px] bg-blue-950/60 rounded-xl flex items-center justify-center border-2 border-blue-800 shadow-lg overflow-hidden">
              <DiveproMaskCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
