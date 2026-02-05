import { useEffect, useRef, useState } from 'react'

const MessageSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 lg:py-40 w-full overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-sunflower-cream via-sunflower-gold/5 to-sunflower-cream" />

      {/* Large Decorative Sunflower */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 opacity-10">
        <img
          src="/images/sunflower-icon.png"
          alt=""
          className="w-full h-full animate-slow-spin"
          style={{ animation: 'spin 60s linear infinite' }}
        />
      </div>
      <div className="absolute -left-20 top-1/3 w-64 h-64 opacity-10">
        <img
          src="/images/sunflower-icon.png"
          alt=""
          className="w-full h-full"
          style={{ animation: 'spin 80s linear infinite reverse' }}
        />
      </div>

      {/* Floating Petals */}
      <div className="absolute top-20 left-1/4 w-4 h-4 bg-sunflower-gold/30 rounded-full animate-float" />
      <div className="absolute top-40 right-1/3 w-3 h-3 bg-sunflower-yellow/40 rounded-full animate-float animation-delay-400" />
      <div className="absolute bottom-32 left-1/3 w-5 h-5 bg-sunflower-gold/20 rounded-full animate-float animation-delay-800" />

      <div className="relative z-10 section-padding max-w-5xl mx-auto">
        {/* Main Quote Card */}
        <div
          className={`relative glass-card rounded-3xl p-8 sm:p-12 lg:p-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
            }`}
        >
          {/* Quote Mark */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-sunflower-gold rounded-full flex items-center justify-center shadow-golden">
            <span className="font-playfair text-3xl text-white">"</span>
          </div>

          {/* Main Quote */}
          <blockquote className="mt-6">
            <p
              className={`font-great-vibes text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-sunflower-deep leading-tight transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
            >
              You are the sunflower of my life,
              <br />
              <span className="text-sunflower-gold">turning my world golden</span>
              <br />
              just by being in it.
            </p>
          </blockquote>

          {/* Decorative Line */}
          <div
            className={`mt-8 flex items-center justify-center gap-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'
              }`}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-sunflower-gold/50" />
            <img
              src="/images/sunflower-icon.png"
              alt="sunflower"
              className="w-8 h-8 animate-heartbeat"
            />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-sunflower-gold/50" />
          </div>

          {/* Sub Message */}
          <p
            className={`mt-8 font-playfair italic text-lg sm:text-xl text-sunflower-brown/80 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            Some people bring light so beautiful to your life that you wonder
            how you ever saw anything before they came along.
          </p>

          {/* Signature */}
          <div
            className={`mt-10 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <span className="font-lato text-sm text-sunflower-brown/60 tracking-wider uppercase">
              With admiration
            </span>
            <p className="mt-2 font-great-vibes text-3xl text-sunflower-dark">
              777
            </p>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-sunflower-gold/30 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-sunflower-gold/30 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-sunflower-gold/30 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-sunflower-gold/30 rounded-br-lg" />
        </div>

        {/* Additional Poetic Lines */}
        <div
          className={`mt-16 text-center transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <p className="font-playfair italic text-sunflower-brown/70 text-base sm:text-lg">
            "May your days be as bright as sunflower fields in full bloom,
            <br className="hidden sm:block" />
            and may you always find your way to the light."
          </p>
        </div>
      </div>
    </section>
  )
}

export default MessageSection
