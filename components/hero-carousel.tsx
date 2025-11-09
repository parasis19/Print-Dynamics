"use client"

import { useEffect, useState } from "react"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const slides = [
    {
      title: "1500+",
      subtitle: "Ink Formulations",
      description: "Precision-engineered solutions for every printing need",
      icon: "🎨",
      bgColor: "from-primary/20 to-primary/5",
    },
    {
      title: "25+ Years",
      subtitle: "Industry Leadership",
      description: "Trusted by printers and brand owners worldwide",
      icon: "⭐",
      bgColor: "from-secondary/20 to-secondary/5",
    },
    {
      title: "ISO Certified",
      subtitle: "Quality Assured",
      description: "Exceeding international printing standards",
      icon: "✓",
      bgColor: "from-accent/20 to-accent/5",
    },
    {
      title: "Color Science",
      subtitle: "Innovation Hub",
      description: "Advanced R&D for dynamic printing solutions",
      icon: "🔬",
      bgColor: "from-primary/20 via-secondary/10 to-accent/5",
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlay, slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-12 py-12 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Innovators in Specialized & Security Printing Inks
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-foreground/80 mb-8 md:mb-12 text-balance">
            Mastering the Science of Color Change with Precision & Innovation
          </p>
        </div>
        <div
          className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Link href="/products">
          <button
            
            className="bg-primary text-primary-foreground px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all hover-lift text-sm md:text-base ml-29 lg:ml-0 "
          >
            Explore Products
          </button>
          </Link>

          <button
            onClick={() => scrollToSection("contact")}
            className="border-2 border-primary text-primary px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold hover:bg-primary/5 transition-all text-sm md:text-base"
          >
            Get In Touch
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-primary" size={28} />
        </div>

        <div className="relative w-full mb-12">
          <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden rounded-2xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ${
                  index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${slide.bgColor} flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden`}
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(181,137,61,0.3)_1px,_transparent_1px)] bg-[length:20px_20px]" />
                  </div>

                  <div className="relative z-10 text-center">
                    <div className="text-5xl md:text-6xl mb-4">{slide.icon}</div>
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">
                      {slide.title}
                    </h2>
                    <h3 className="text-xl md:text-2xl text-foreground/70 font-semibold mb-4">{slide.subtitle}</h3>
                    <p className="text-base md:text-lg text-foreground/60 max-w-md">{slide.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-20 bg-primary/80 hover:bg-primary text-primary-foreground p-2 md:p-3 rounded-full transition-all hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-20 bg-primary/80 hover:bg-primary text-primary-foreground p-2 md:p-3 rounded-full transition-all hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center gap-2 mt-6 md:mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index)
                  setIsAutoPlay(false)
                }}
                className={`transition-all rounded-full ${
                  index === currentSlide ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-primary/40 hover:bg-primary/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        
       
      </div>
    </section>
  )
}
