import { useEffect, useRef, useState } from 'react'
import { Sun, Heart, Sparkles } from 'lucide-react'

const comparisonCards = [
  {
    icon: Sun,
    title: 'She Turns Toward Light',
    description: 'Like a sunflower follows the sun across the sky, Binita seeks the brightest moments in life. Her optimism is contagious, her smile a beacon that guides others through cloudy days.',
  },
  {
    icon: Heart,
    title: 'She Warms Every Room',
    description: 'Her presence is like morning sunlight streaming through a window—gentle, warm, and impossible to ignore. She has a way of making everyone feel seen, heard, and valued.',
  },
  {
    icon: Sparkles,
    title: 'She Stands Tall & Radiant',
    description: 'Among a field of flowers, the sunflower stands tallest. Binita carries herself with grace and confidence, radiating a beauty that comes from within—a golden heart that shines for all.',
  },
]

const ComparisonSection = () => {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false])
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    cardRefs.current.forEach((card, index) => {
      if (card) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisibleCards(prev => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
              observer.unobserve(card)
            }
          },
          { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
        )
        observer.observe(card)
        observers.push(observer)
      }
    })

    return () => observers.forEach(obs => obs.disconnect())
  }, [])

  return (
    <section 
      id="comparison-section"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-36 w-full"
    >
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-sunflower-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-sunflower-yellow/5 rounded-full blur-3xl" />

      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="font-playfair italic text-sunflower-dark text-lg sm:text-xl">
            A comparison written from the heart
          </span>
          <h2 className="mt-4 font-great-vibes text-5xl sm:text-6xl md:text-7xl text-sunflower-deep">
            Like a Sunflower<span className="text-sunflower-gold">...</span>
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-sunflower-gold/50" />
            <img 
              src="/images/sunflower-icon.png" 
              alt="sunflower" 
              className="w-6 h-6 animate-sway"
            />
            <div className="h-px w-12 bg-sunflower-gold/50" />
          </div>
        </div>

        {/* Poetic Introduction */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="poetic-text text-lg sm:text-xl leading-relaxed">
            "There are flowers that bloom in silence, yet their beauty speaks volumes. 
            There are souls that shine without trying, lighting up the world around them. 
            Binita is like the sunflower—quietly magnificent, unapologetically bright, 
            and forever reaching toward the light."
          </p>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {comparisonCards.map((card, index) => (
            <div
              key={index}
              ref={el => { cardRefs.current[index] = el }}
              className={`group relative transition-all duration-700 ${
                visibleCards[index] 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-full glass-card rounded-3xl p-8 sm:p-10 transition-all duration-500 group-hover:shadow-golden group-hover:-translate-y-2">
                {/* Icon */}
                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-sunflower-gold/20 to-sunflower-yellow/20 border border-sunflower-gold/30">
                  <card.icon className="w-7 h-7 text-sunflower-dark" />
                </div>

                {/* Content */}
                <h3 className="font-playfair text-xl sm:text-2xl text-sunflower-deep mb-4">
                  {card.title}
                </h3>
                <p className="font-lato text-sunflower-brown/80 leading-relaxed text-sm sm:text-base">
                  {card.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sunflower-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Poetic Closing */}
        <div className="mt-16 sm:mt-20 text-center">
          <p className="font-great-vibes text-3xl sm:text-4xl text-sunflower-dark/80">
            "In a world full of roses, be someone's sunflower"
          </p>
          <p className="mt-4 font-lato text-sunflower-brown/70 text-sm">
            — And Binita, you are exactly that
          </p>
        </div>
      </div>
    </section>
  )
}

export default ComparisonSection
