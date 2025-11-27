import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-primary/5 via-background to-accent/5 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            <span>منصة خيرية 100% مجانية</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            شارك كتابك، أنر عقلاً
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            منصة تجمع الطلاب والجمعيات الخيرية لتبادل الكتب الدراسية والتبرع بها مجاناً. ساعد طالب محتاج أو احصل على كتبك
            بدون أي تكلفة.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" asChild className="w-full sm:w-auto text-lg px-8">
              <Link href="/books" className="flex items-center gap-2">
                تصفح الكتب المتاحة
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-lg px-8 bg-transparent">
              <Link href="/donate">أضف كتابك الآن</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-xl mx-auto">
            <div className="text-center p-4 rounded-2xl bg-card border border-border">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-xl bg-primary/10">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">+500</div>
              <div className="text-sm text-muted-foreground">كتاب متاح</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-card border border-border">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-xl bg-accent/20">
                <Users className="w-6 h-6 text-accent-foreground" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">+1200</div>
              <div className="text-sm text-muted-foreground">مستخدم نشط</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-card border border-border">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-xl bg-primary/10">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground">+15</div>
              <div className="text-sm text-muted-foreground">جمعية خيرية</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
