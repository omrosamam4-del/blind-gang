import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BooksSection } from "@/components/books-section"

export default function BooksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">تصفح جميع الكتب</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                اعثر على الكتاب الذي تحتاجه أو تبرع بكتبك للطلاب المحتاجين
              </p>
            </div>
          </div>
        </div>
        <BooksSection />
      </main>
      <Footer />
    </div>
  )
}
