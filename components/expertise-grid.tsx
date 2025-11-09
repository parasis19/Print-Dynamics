"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Zap, Droplets, Palette } from "lucide-react"

interface ExpertiseCard {
  icon: React.ReactNode
  title: string
  description: string
  items: string[]
}

const expertiseCards: ExpertiseCard[] = [
  {
    icon: <Zap className="w-12 h-12 text-primary" />,
    title: "Security Inks",
    description: "Advanced protection against counterfeiting and fraud",
    items: ["Infrared-Responsive Ink", "Latent Image Ink", "Taggant Anti-Counterfeit"],
  },
  {
    icon: <Palette className="w-12 h-12 text-secondary" />,
    title: "Color-Change Technologies",
    description: "Revolutionary inks that transform with temperature and light",
    items: ["Thermochromic", "Photochromic", "Piezochromic"],
  },
  {
    icon: <Droplets className="w-12 h-12 text-accent" />,
    title: "Textile & Special Effects",
    description: "Innovative solutions for fabric and decorative applications",
    items: ["Garment Decoration", "Plastisol Effects", "Water-Based DTG"],
  },
]

export function ExpertiseGrid() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="expertise" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Our Expertise</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Three decades of innovation in specialized inks, mastering the science of color, security, and special
            effects.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expertiseCards.map((card, index) => (
            <div
              key={index}
              className={`fade-in-up transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 h-full hover-lift glow-accent">
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3">{card.title}</h3>
                <p className="text-foreground/70 mb-6">{card.description}</p>
                <ul className="space-y-2">
                  {card.items.map((item, i) => (
                    <li key={i} className="text-sm text-foreground/60 flex items-start gap-2">
                      <span className="text-primary font-bold mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
