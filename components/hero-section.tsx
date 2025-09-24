import { DiveproMaskCanvas } from './DiveproMaskCanvas'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-blue-300/20 to-transparent transform rotate-12 blur-sm"></div>
        <div className="absolute top-0 left-1/2 w-24 h-full bg-gradient-to-b from-blue-200/15 to-transparent transform -rotate-6 blur-sm"></div>
        <div className="absolute top-0 right-1/3 w-28 h-full bg-gradient-to-b from-blue-300/25 to-transparent transform rotate-8 blur-sm"></div>
      </div>

      <div className="container mx-auto px-6 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-light text-white leading-tight">
              THE ONLY <span className="font-bold">DIVE COMPUTER</span> THAT
              <br />
              SEES YOU THROUGH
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
