import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToNext = () => {
    const nextSection = document.getElementById('comparison-section')
    nextSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/images/hero-sunflower.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.1)',
        }}
      >
        {/* Golden Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-sunflower-gold/20 via-transparent to-sunflower-cream/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-sunflower-deep/30 via-transparent to-sunflower-deep/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Subheading */}
        <div 
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-playfair italic text-white/90 text-lg sm:text-xl md:text-2xl tracking-wider drop-shadow-lg">
            In a garden of endless blooms, one flower stands alone...
          </span>
        </div>

        {/* Main Heading */}
        <h1 
          className={`mt-6 font-great-vibes text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] text-white drop-shadow-2xl transition-all duration-1200 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'
          }`}
          style={{
            textShadow: '0 4px 30px rgba(0,0,0,0.3), 0 0 60px rgba(255,215,0,0.4)',
          }}
        >
          Binita
        </h1>

        {/* Subtitle */}
        <div 
          className={`mt-4 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-playfair italic text-2xl sm:text-3xl md:text-4xl text-sunflower-cream drop-shadow-lg">
            My Sunflower
          </span>
        </div>

        {/* Decorative Line */}
        <div 
          className={`mt-8 flex items-center justify-center gap-4 transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-sunflower-gold to-transparent" />
          <img 
            src="/images/sunflower-icon.png" 
            alt="sunflower" 
            className="w-8 h-8 animate-sway"
          />
          <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-sunflower-gold to-transparent" />
        </div>

        {/* Poetic Intro */}
        <p 
          className={`mt-8 font-lato text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          She turns her face toward the light, radiating warmth that touches every soul around her. 
          Like the sunflower seeks the sun, she brings golden joy to all who know her.
        </p>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/70 hover:text-sunflower-gold transition-all duration-500 cursor-pointer group ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-sm font-lato tracking-wider">Discover More</span>
        <ChevronDown className="w-6 h-6 animate-bounce group-hover:text-sunflower-gold" />
      </button>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sunflower-cream to-transparent z-10" />
    </section>
  )
}

export default HeroSection
