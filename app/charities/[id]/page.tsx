import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { charities } from "@/lib/charities-data"
import { Building2, MapPin, BookOpen, CheckCircle2, Phone, Mail, Globe, MessageCircle, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function CharityDetailPage({ params }: PageProps) {
  const { id } = await params
  const charity = charities.find((c) => c.id === id)

  if (!charity) {
    notFound()
  }

  const progress = Math.round((charity.booksReceived / charity.booksNeeded) * 100)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Back Link */}
          <Link
            href="/charities"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowRight className="w-4 h-4" />
            العودة للجمعيات
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Charity Info Card */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row items-start gap-6">
                    <div className="w-24 h-24 rounded-2xl bg-muted overflow-hidden flex-shrink-0">
                      <Image
                        src={charity.logo || "/placeholder.svg"}
                        alt={charity.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h1 className="text-2xl md:text-3xl font-bold text-foreground">{charity.name}</h1>
                        {charity.verified && <CheckCircle2 className="w-6 h-6 text-primary" />}
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" />
                        {charity.location}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{charity.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Progress Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    حملة جمع الكتب
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">التقدم</span>
                      <span className="font-bold text-lg text-foreground">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
                      <span>تم استلام {charity.booksReceived} كتاب</span>
                      <span>الهدف: {charity.booksNeeded} كتاب</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/10 rounded-xl">
                      <div className="text-2xl font-bold text-green-600">{charity.booksReceived}</div>
                      <div className="text-sm text-muted-foreground">كتاب تم استلامه</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/10 rounded-xl">
                      <div className="text-2xl font-bold text-orange-600">
                        {charity.booksNeeded - charity.booksReceived}
                      </div>
                      <div className="text-sm text-muted-foreground">كتاب متبقي</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Needed Books */}
              <Card>
                <CardHeader>
                  <CardTitle>الكتب المطلوبة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {charity.neededBooks.map((book, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                        <div>
                          <div className="font-medium text-foreground">{book.subject}</div>
                          <div className="text-sm text-muted-foreground">{book.grade}</div>
                        </div>
                        <Badge variant="secondary">مطلوب {book.quantity} نسخة</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Donate CTA */}
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6 text-center">
                  <Building2 className="w-12 h-12 mx-auto mb-4 opacity-90" />
                  <h3 className="text-xl font-bold mb-2">ساهم معنا</h3>
                  <p className="text-sm opacity-90 mb-4">تبرع بكتبك المستعملة وساعد طالب محتاج</p>
                  <Button variant="secondary" size="lg" className="w-full" asChild>
                    <Link href="/donate">تبرع الآن</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <CardTitle>معلومات التواصل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <a
                    href={`tel:${charity.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted-foreground/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">الهاتف</div>
                      <div className="font-medium text-foreground">{charity.phone}</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${charity.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted-foreground/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">البريد الإلكتروني</div>
                      <div className="font-medium text-foreground text-sm">{charity.email}</div>
                    </div>
                  </a>

                  {charity.website && (
                    <a
                      href={charity.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted-foreground/10 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">الموقع الإلكتروني</div>
                        <div className="font-medium text-foreground text-sm">زيارة الموقع</div>
                      </div>
                    </a>
                  )}

                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a
                      href={`https://wa.me/${charity.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      تواصل عبر واتساب
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
