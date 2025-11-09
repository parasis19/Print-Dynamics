"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"

export function ScrollToTop() {
  const [showScroll, setShowScroll] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    showScroll && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 md:bottom-8 right-6 md:right-8 p-2.5 md:p-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all hover-lift shadow-lg z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    )
  )
}
