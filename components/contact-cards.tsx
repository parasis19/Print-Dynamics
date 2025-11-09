"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react"

interface ContactCard {
  icon: React.ReactNode
  title: string
  description: string
  action: string
  link: string
  external?: boolean
}

const contactCards: ContactCard[] = [
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: "WhatsApp Chat",
    description: "Chat with us on WhatsApp for quick support",
    action: "Start Chat",
    link: "https://wa.me/+918044464640",
    external: true,
  },
  {
    icon: <Phone className="w-8 h-8" />,
    title: "Call Us",
    description: "+91 8044464640 - Direct line for inquiries",
    action: "Call Now",
    link: "tel:+918044464640",
  },
  {
    icon: <Mail className="w-8 h-8" />,
    title: "Email",
    description: "info@printdynamic.com - Response within 24 hours",
    action: "Send Email",
    link: "mailto:info@printdynamic.com",
  },
]

export function ContactCards() {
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
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Get In Touch</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Connect with our team to discuss your printing ink requirements and custom solutions
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactCards.map((card, index) => (
            <a
              key={index}
              href={card.link}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noopener noreferrer" : undefined}
              className={`block transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-card border border-border rounded-2xl p-8 h-full hover-lift glow-accent cursor-pointer">
                <div className="text-primary mb-4">{card.icon}</div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{card.title}</h3>
                <p className="text-foreground/70 mb-6 text-sm">{card.description}</p>
                <div className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors">
                  {card.action}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Address Info */}
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="text-primary" size={24} />
            <h3 className="font-serif text-2xl font-bold text-foreground">Our Location</h3>
          </div><div className="w-full mt-6 rounded-2xl overflow-hidden shadow-md">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d931.3963648060505!2d72.85097238663491!3d19.000160002358278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cf029de86a9d%3A0x743708ac316d4af7!2sPrint%20Dynamic!5e1!3m2!1sen!2sin!4v1762681513739!5m2!1sen!2sin"
    width="100%"
    height="300"
    style={{ border: 0 }}
    
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
        </div>
      </div>
    </section>
  )
}
