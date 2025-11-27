import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { books } from "@/lib/data"
import {
  MapPin,
  Clock,
  User,
  Building2,
  RefreshCw,
  Heart,
  Search,
  Phone,
  MessageCircle,
  ArrowRight,
  BookOpen,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function BookDetailPage({ params }: PageProps) {
  const { id } = await params
  const book = books.find((b) => b.id === id)

  if (!book) {
    notFound()
  }

  const getTypeIcon = () => {
    switch (book.type) {
      case "تبرع":
        return <Heart className="w-4 h-4" />
      case "تبادل":
        return <RefreshCw className="w-4 h-4" />
      case "طلب":
        return <Search className="w-4 h-4" />
    }
  }

  const getTypeColor = () => {
    switch (book.type) {
      case "تبرع":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
      case "تبادل":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
      case "طلب":
        return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
    }
  }

  const getTypeBg = () => {
    switch (book.type) {
      case "تبرع":
        return "bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800"
      case "تبادل":
        return "bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800"
      case "طلب":
        return "bg-orange-50 dark:bg-orange-900/10 border-orange-200 dark:border-orange-800"
    }
  }

  const getTypeText = () => {
    switch (book.type) {
      case "تبرع":
        return "هذا الكتاب متاح للتبرع مجاناً"
      case "تبادل":
        return "صاحب الكتاب يريد تبادله بكتاب آخر"
      case "طلب":
        return "هذا طلب لكتاب - إذا كان لديك الكتاب تواصل مع الطالب"
    }
  }

  // Find similar books (same grade or subject)
  const similarBooks = books
    .filter((b) => b.id !== book.id && (b.grade === book.grade || b.subject === book.subject))
    .slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Back Link */}
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
            <ArrowRight className="w-4 h-4" />
            العودة للرئيسية
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Book Image & Basic Info */}
              <Card className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  {/* Image */}
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-muted">
                    <Image src={book.image || "/placeholder.svg"} alt={book.title} fill className="object-cover" />
                    <div className="absolute top-3 right-3">
                      <Badge className={`${getTypeColor()} flex items-center gap-1 text-sm`}>
                        {getTypeIcon()}
                        {book.type}
                      </Badge>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex flex-col">
                    <div className="flex-1">
                      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{book.title}</h1>
                      <p className="text-lg text-muted-foreground mb-4">{book.grade}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        <Badge variant="secondary" className="text-sm">
                          {book.subject}
                        </Badge>
                        <Badge variant="outline" className="text-sm">
                          حالة: {book.condition}
                        </Badge>
                      </div>

                      {/* Type Info Box */}
                      <div className={`p-4 rounded-xl border ${getTypeBg()} mb-6`}>
                        <div className="flex items-center gap-2 mb-1">
                          {getTypeIcon()}
                          <span className="font-medium">{book.type}</span>
                        </div>
                        <p className="text-sm opacity-80">{getTypeText()}</p>
                      </div>

                      {/* Exchange For */}
                      {book.exchangeFor && (
                        <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 mb-6">
                          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 mb-1">
                            <RefreshCw className="w-4 h-4" />
                            <span className="font-medium">يريد تبادله بـ:</span>
                          </div>
                          <p className="text-blue-800 dark:text-blue-300">{book.exchangeFor}</p>
                        </div>
                      )}

                      {/* Description */}
                      {book.description && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-foreground mb-2">الوصف</h3>
                          <p className="text-muted-foreground">{book.description}</p>
                        </div>
                      )}
                    </div>

                    {/* Meta Info */}
                    <div className="space-y-2 pt-4 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{book.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{book.createdAt}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Similar Books */}
              {similarBooks.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      كتب مشابهة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {similarBooks.map((similarBook) => (
                        <Link key={similarBook.id} href={`/book/${similarBook.id}`}>
                          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted-foreground/10 transition-colors">
                            <div className="w-16 h-20 rounded-lg bg-background overflow-hidden flex-shrink-0">
                              <Image
                                src={similarBook.image || "/placeholder.svg"}
                                alt={similarBook.title}
                                width={64}
                                height={80}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-medium text-foreground text-sm line-clamp-1">{similarBook.title}</h4>
                              <p className="text-xs text-muted-foreground line-clamp-1">{similarBook.grade}</p>
                              <Badge
                                className={`mt-1 text-xs ${
                                  similarBook.type === "تبرع"
                                    ? "bg-green-100 text-green-700"
                                    : similarBook.type === "تبادل"
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-orange-100 text-orange-700"
                                }`}
                              >
                                {similarBook.type}
                              </Badge>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {book.userType === "جمعية" ? (
                      <Building2 className="w-5 h-5 text-primary" />
                    ) : (
                      <User className="w-5 h-5 text-primary" />
                    )}
                    {book.type === "طلب" ? "الطالب المحتاج" : "المتبرع"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      {book.userType === "جمعية" ? (
                        <Building2 className="w-7 h-7 text-primary" />
                      ) : (
                        <User className="w-7 h-7 text-primary" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{book.userName}</h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {book.userType}
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckCircle className="w-3 h-3" />
                          موثق
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border space-y-3">
                    <Button className="w-full" size="lg" asChild>
                      <a
                        href={`https://wa.me/201234567890`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        تواصل عبر واتساب
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" size="lg" asChild>
                      <a href="tel:+201234567890" className="flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        اتصل الآن
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Tips Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">نصائح للتواصل</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>تأكد من حالة الكتاب قبل الاستلام</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>اتفق على مكان عام للقاء</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>كن مهذباً واشكر المتبرع</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>مرر الخير وتبرع بكتبك بعد الانتهاء</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Report */}
              <div className="text-center">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  الإبلاغ عن مشكلة
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
