"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle } from "lucide-react"
import { products } from "../lib/product" // 👈 Import from separate file
interface Product {
  id: string
  name: string
  category: string
  description: string
  features: string[]
  image: string
}



export function ProductsShowcase() {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [selectedCategory, setSelectedCategory] = useState("All")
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

  const categories = ["All", ...new Set(products.map((p) => p.category))]

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredProducts(products)
    } else {
      setFilteredProducts(products.filter((p) => p.category === selectedCategory))
    }
  }, [selectedCategory])

  const handleWhatsAppClick = (productName: string) => {
    const phoneNumber = "+918044464640" // Replace with your WhatsApp number
    const message = `Hi! I'm interested in getting a quote for: ${productName}`
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="products" className="py-12 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Our Product Catalog
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto text-pretty">
            Discover our comprehensive range of specialized printing inks for every application
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-12 md:mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid - Mobile First */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/30 flex flex-col h-full ${
                isVisible ? "animate-fadeIn" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Product Image */}
              <div className="relative w-full h-48 md:h-56 overflow-hidden bg-background/50">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-2">{product.name}</h3>

                <p className="text-sm md:text-base text-foreground/70 mb-4 flex-grow">{product.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs md:text-sm text-foreground/60">
                        <span className="text-primary font-bold">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp Button */}
                <button
                  onClick={() => handleWhatsAppClick(product.name)}
                  className="w-full bg-primary text-primary-foreground py-2.5 md:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all hover-lift"
                >
                  <MessageCircle size={18} />
                  <span>Get Quote</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-foreground/60">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
