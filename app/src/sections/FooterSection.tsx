import { Heart } from 'lucide-react'

const FooterSection = () => {
  return (
    <footer className="relative py-16 sm:py-20 w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-sunflower-gold/10 to-sunflower-cream" />

      {/* Large Watermark Name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span
          className="font-great-vibes text-[20vw] text-sunflower-gold/5 whitespace-nowrap select-none"
          style={{ transform: 'rotate(-5deg)' }}
        >
          777
        </span>
      </div>

      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sunflower-gold/40 to-transparent" />

      <div className="relative z-10 section-padding max-w-4xl mx-auto text-center">
        {/* Closing Message */}
        <div className="mb-10">
          <span className="font-playfair italic text-sunflower-dark text-lg">
            With warm thoughts and a grateful heart
          </span>
        </div>

        {/* Main Footer Content */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 inline-block max-w-lg mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-sunflower-gold fill-sunflower-gold/30 animate-heartbeat" />
          </div>

          <p className="font-great-vibes text-3xl sm:text-4xl text-sunflower-deep mb-3">
            This little garden was made for you
          </p>

          <p className="font-lato text-sunflower-brown/70 text-sm">
            A small corner of the internet, dedicated to celebrating
            the sunshine you bring into this world.
          </p>

          {/* Decorative Element */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-sunflower-gold/40" />
            <img
              src="/images/sunflower-icon.png"
              alt="sunflower"
              className="w-5 h-5"
            />
            <div className="h-px w-8 bg-sunflower-gold/40" />
          </div>
        </div>

        {/* Creator Credit */}
        <div className="mt-10">
          <p className="font-lato text-sunflower-brown/60 text-sm">
            Crafted with <span className="text-sunflower-gold">sunshine</span> and{' '}
            <span className="text-red-400">affection</span> by
          </p>
          <p className="mt-2 font-great-vibes text-2xl text-sunflower-dark">
            777
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-sunflower-gold/20">
          <p className="font-lato text-xs text-sunflower-brown/50">
            For Binita · Made with love · {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Bottom Decorative Sunflowers */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-8 opacity-20">
        {[...Array(5)].map((_, i) => (
          <img
            key={i}
            src="/images/sunflower-icon.png"
            alt=""
            className="w-12 h-12"
            style={{
              animation: `sway ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>
    </footer>
  )
}

export default FooterSection
