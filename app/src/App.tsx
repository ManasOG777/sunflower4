import { useEffect, useRef, useState } from 'react'
import './App.css'
import HeroSection from './sections/HeroSection'
import ComparisonSection from './sections/ComparisonSection'
import GallerySection from './sections/GallerySection'
import MessageSection from './sections/MessageSection'
import FooterSection from './sections/FooterSection'
import FloatingPetals from './components/FloatingPetals'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div ref={mainRef} className="relative min-h-screen bg-sunflower-cream overflow-x-hidden">
      {/* Floating Petals Background */}
      <FloatingPetals />
      
      {/* Golden Glow Overlay following scroll */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at 50% ${50 + scrollY * 0.02}%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <ComparisonSection />
        <GallerySection />
        <MessageSection />
        <FooterSection />
      </main>
    </div>
  )
}

export default App
