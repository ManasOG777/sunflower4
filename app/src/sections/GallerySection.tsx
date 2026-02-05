import { useEffect, useRef, useState } from 'react'
import { Camera, Plus, ImageIcon } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    title: 'Binita\'s Moment',
    description: 'A space reserved for your beautiful memories. Add your photo here.',
    image: '/images/image.png',
    isPlaceholder: false,
  },
  {
    id: 2,
    title: 'Your Sunshine',
    description: 'Another special moment waiting to be captured. Your photo belongs here.',
    image: '/images/image-copy.png',
    isPlaceholder: false,
  },
]

const GallerySection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([false, false])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    itemRefs.current.forEach((item, index) => {
      if (item) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisibleItems(prev => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
              observer.unobserve(item)
            }
          },
          { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
        )
        observer.observe(item)
        observers.push(observer)
      }
    })

    return () => observers.forEach(obs => obs.disconnect())
  }, [])

  return (
    <section
      id="gallery-section"
      className="relative py-20 sm:py-28 lg:py-36 w-full bg-gradient-to-b from-sunflower-cream via-white/50 to-sunflower-cream"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sunflower-gold/30 to-transparent" />
      <div className="absolute top-40 right-20 w-72 h-72 bg-sunflower-yellow/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-sunflower-gold/5 rounded-full blur-3xl" />

      <div className="section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="font-playfair italic text-sunflower-dark text-lg sm:text-xl">
            Capturing moments, preserving memories
          </span>
          <h2 className="mt-4 font-great-vibes text-5xl sm:text-6xl md:text-7xl text-sunflower-deep">
            Moments in Bloom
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
          <p className="mt-6 font-lato text-sunflower-brown/70 max-w-xl mx-auto">
            Every sunflower has its moments of glory. Here are some spaces to preserve yours, Binita.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-2xl mx-auto">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              ref={el => { itemRefs.current[index] = el }}
              className={`group relative transition-all duration-700 ${visibleItems[index]
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-12'
                }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-golden-lg group-hover:-translate-y-1">
                {item.isPlaceholder ? (
                  // Photo Placeholder
                  <div className="photo-placeholder w-full h-full flex flex-col items-center justify-center p-6">
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-sunflower-gold/20 flex items-center justify-center mb-4 group-hover:bg-sunflower-gold/30 transition-colors">
                        <Camera className="w-8 h-8 text-sunflower-dark/60" />
                      </div>
                      <h4 className="font-playfair text-lg text-sunflower-deep mb-2">
                        {item.title}
                      </h4>
                      <p className="font-lato text-sm text-sunflower-brown/60 mb-4">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-2 text-sunflower-gold/70 text-sm">
                        <Plus className="w-4 h-4" />
                        <span>Add Photo</span>
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 border border-sunflower-gold/20 rounded-full" />
                    <div className="absolute bottom-4 left-4 w-6 h-6 border border-sunflower-gold/20 rounded-full" />
                  </div>
                ) : (
                  // Actual Image
                  <>
                    <img
                      src={item.image || ''}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-sunflower-deep/80 via-sunflower-deep/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <h4 className="font-playfair text-xl text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="font-lato text-sm text-white/80 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {item.description}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add More Photos CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 glass-card rounded-full px-6 py-3">
            <ImageIcon className="w-5 h-5 text-sunflower-gold" />
            <span className="font-lato text-sunflower-brown text-sm">
              Two spaces reserved for your special photos, Binita
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-sunflower-gold/30 to-transparent" />
    </section>
  )
}

export default GallerySection
