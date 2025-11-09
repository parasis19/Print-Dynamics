"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const isHomePage = pathname === "/"

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-md" : "bg-background"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-serif font-bold text-lg">PD</span>
          </div>
          <span className="font-serif font-bold text-xl text-foreground hidden sm:inline">Print Dynamic</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Home", id: "home", href: "/" },
            { label: "Expertise", id: "expertise", href: "/" },
            { label: "Products", href: "/products" },
            { label: "About", id: "about", href: "/" },
          ].map((item) => {
            if (item.href === "/products") {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              )
            } else {
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    if (isHomePage) {
                      scrollToSection(item.id!)
                    } else {
                      window.location.href = item.href
                    }
                  }}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              )
            }
          })}
        </div>

        {/* Desktop CTA */}
        <button
          onClick={() => {
            if (isHomePage) {
              scrollToSection("contact")
            } else {
              window.location.href = "/#contact"
            }
          }}
          className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-all hover-lift"
        >
          Inquire Now
        </button>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden" aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="flex flex-col gap-4 px-6 py-4">
            {[
              { label: "Home", id: "home", href: "/" },
              { label: "Expertise", id: "expertise", href: "/" },
              { label: "About", id: "about", href: "/" },
              { label: "Contact", id: "contact", href: "/" },
            ].map(({ label, id, href }) => (
              <button
                key={id}
                onClick={() => {
                  if (isHomePage) {
                    scrollToSection(id)
                  } else {
                    window.location.href = `${href}#${id}`
                  }
                }}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                {label}
              </button>
            ))}
            <Link href="/products" className="text-left text-foreground hover:text-primary transition-colors">
              Products
            </Link>
            <button
              onClick={() => {
                if (isHomePage) {
                  scrollToSection("contact")
                } else {
                  window.location.href = "/#contact"
                }
              }}
              className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-all"
            >
              Inquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
