"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mb-[30rem] max-w-4xl mx-auto px-6 md:px-12 text-center py-20">
        <h1
          className={`font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-6 transition-all duration-1000 text-balance ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Innovators in Specialized & Security Printing Inks
        </h1>

        <p
          className={`text-base md:text-lg lg:text-xl text-foreground/80 mb-8 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Mastering the Science of Color Change with 1500+ Formulations
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Link href="/products">
          <button
            
            className="bg-primary text-primary-foreground px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all hover-lift text-sm md:text-base"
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
      </div>
    </section>
  )
}
