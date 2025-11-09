"use client"

import { useState, useRef, useEffect } from "react"

interface ProductCategory {
  id: string
  name: string
  items: string[]
}

const productCategories: ProductCategory[] = [
  {
    id: "security",
    name: "Security Inks",
    items: ["Infrared-Responsive Ink", "Latent Image Ink", "Taggant Anti-Counterfeit Ink"],
  },
  {
    id: "textile",
    name: "Garment & Textile",
    items: [
      "Garment-Textile Decoration Inks",
      "Plastisol Special Effects",
      "Water-Based DTG Inks",
      "Discharge Reactive Inks",
    ],
  },
  {
    id: "magic",
    name: "Magic Printing Inks",
    items: ["Thermo Reveal Ink", "Photochromic Ink", "UV Glow Ink", "Aromatic Printing Inks"],
  },
  {
    id: "specialty",
    name: "Specialty Effects",
    items: ["Rub & Sniff Fragrance Inks", "Long-Life Aroma Microcapsules", "Special Effects Coatings"],
  },
]

export function ProductsTabs() {
  const [activeTab, setActiveTab] = useState("security")
  const [isMobile, setIsMobile] = useState(false)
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

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const activeCategory = productCategories.find((cat) => cat.id === activeTab)

  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Product Categories</h2>
          <p className="text-lg text-foreground/70">
            Comprehensive ink solutions across security, textile, specialty, and magic printing applications
          </p>
        </div>

        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Tabs */}
          {isMobile ? (
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full mb-8 px-4 py-2 border border-border rounded-lg bg-card text-foreground"
            >
              {productCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          ) : (
            <div className="flex gap-2 mb-8 border-b border-border overflow-x-auto">
              {productCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-6 py-3 font-semibold transition-all whitespace-nowrap border-b-2 ${
                    activeTab === cat.id
                      ? "border-primary text-primary"
                      : "border-transparent text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          {activeCategory && (
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeCategory.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-background/50 transition-colors"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">{item}</p>
                      <p className="text-sm text-foreground/60 mt-1">
                        Premium formulation for professional applications
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
