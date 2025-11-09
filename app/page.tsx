import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { ExpertiseGrid } from "@/components/expertise-grid"
import { About } from "@/components/about"
import { Achievements } from "@/components/achievements"
import { ProductsTabs } from "@/components/products-tabs"
import { ContactCards } from "@/components/contact-cards"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="scroll-smooth">
      <Header />
      <HeroCarousel />
      <ExpertiseGrid />
      <About />
      <Achievements />
      <ProductsTabs />
      <ContactCards />
      <Footer />
    </div>
  )
}
