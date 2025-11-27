import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BooksSection } from "@/components/books-section"
import { HowItWorks } from "@/components/how-it-works"
import { CharitiesPreview } from "@/components/charities-preview"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BooksSection />
        <HowItWorks />
        <CharitiesPreview />
      </main>
      <Footer />
    </div>
  )
}
