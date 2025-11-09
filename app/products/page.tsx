"use client"

import { useEffect } from "react"
import { Header } from "@/components/header"
import { ProductsShowcase } from "@/components/products-showcase"
import { ContactCards } from "@/components/contact-cards"
import { Footer } from "@/components/footer"

export default function ProductsPage() {
  useEffect(() => {
    // Scroll to top when navigating to this page
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="scroll-smooth">
      <Header />
      <ProductsShowcase />
      <ContactCards />
      <Footer />
    </div>
  )
}
