"use client"

import { useEffect, useRef, useState } from "react"
import { Zap, Users, Globe } from "lucide-react"

export function About() {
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

  const aboutCards = [
    {
      icon: Zap,
      title: "1500+ Formulations",
      description:
        "Our founder Akil Abbas Contractor has developed over 1500 unique ink formulations, recognized in the Limca Book of Records.",
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description:
        "Honored by SPTF Foundation (USA) for excellence in ink chemistry research and contributions to the industry.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Dedicated team of chemists and printing specialists committed to innovation and quality.",
    },
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              About Print Dynamic
            </h2>
            <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto text-pretty">
              We are pioneers in specialized and security printing inks, driven by innovation and dedicated to
              excellence
            </p>
          </div>

          {/* About Cards - Mobile First */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {aboutCards.map((card, index) => {
              const Icon = card.icon
              return (
                <div
                  key={index}
                  className={`bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 ${
                    isVisible ? "animate-fadeIn" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">{card.title}</h3>
                  <p className="text-sm md:text-base text-foreground/70 leading-relaxed">{card.description}</p>
                </div>
              )
            })}
          </div>

          {/* Story Section */}
          <div className="mt-12 md:mt-16 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 md:p-10 border border-border">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">Our Story</h3>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-4">
              Print Dynamic was founded on the principle that specialized printing inks require deep scientific
              expertise and unwavering commitment to quality. With over 1500 unique formulations developed, we've become
              industry leaders in security inks, textile decoration, and magic printing applications.
            </p>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
              Our mission is to push the boundaries of printing innovation while maintaining the highest standards of
              excellence. Every product we create is a testament to our dedication to innovation, sustainability, and
              customer success.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
