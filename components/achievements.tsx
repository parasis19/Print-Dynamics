"use client"

import { useEffect, useRef, useState } from "react"
import { Award } from "lucide-react"

export function Achievements() {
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
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div
          ref={ref}
          className={`border-2 border-primary rounded-2xl p-6 md:p-10 lg:p-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
            <div className="p-3 md:p-4 bg-primary/10 rounded-full flex-shrink-0">
              <Award className="w-6 md:w-8 h-6 md:h-8 text-primary" />
            </div>
            <div className="w-full">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4 text-balance">
                Industry Recognition
              </h2>
              <p className="text-base md:text-lg text-foreground/70 mb-4 md:mb-6 leading-relaxed">
                Our founder, Akil Abbas Contractor, is recognized by the{" "}
                <span className="font-semibold text-primary">Limca Book of Records</span> for developing over 1500
                unique ink formulations—a testament to our commitment to innovation and excellence.
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
                We've also been honored by the{" "}
                <span className="font-semibold text-secondary">SPTF Foundation (USA)</span> for our contributions to
                excellence in ink chemistry research, positioning us as leaders in the global ink industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
