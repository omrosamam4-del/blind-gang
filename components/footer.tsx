import Link from "next/link"
import { BookOpen, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">كتابي</span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md">
              منصة خيرية مجانية تهدف لربط الطلاب والجمعيات الخيرية لتبادل الكتب الدراسية والتبرع بها. معاً نبني مجتمع
              متعلم ومتكافل.
            </p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span>صنع بـ</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>في مصر</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/books" className="text-muted-foreground hover:text-primary transition-colors">
                  تصفح الكتب
                </Link>
              </li>
              <li>
                <Link href="/request" className="text-muted-foreground hover:text-primary transition-colors">
                  اطلب كتاب
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-muted-foreground hover:text-primary transition-colors">
                  تبرع بكتاب
                </Link>
              </li>
              <li>
                <Link href="/charities" className="text-muted-foreground hover:text-primary transition-colors">
                  الجمعيات الخيرية
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-foreground mb-4">الدعم</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  عن المنصة
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  تواصل معنا
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} كتابي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
