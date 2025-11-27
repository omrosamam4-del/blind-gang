import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { charities } from "@/lib/charities-data"
import { Building2, MapPin, BookOpen, CheckCircle2, Phone, Mail, Globe, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CharitiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">الجمعيات الخيرية</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              تعاون مع الجمعيات الخيرية الموثوقة لإيصال كتبك للطلاب المحتاجين في جميع أنحاء مصر
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{charities.length}</div>
                <div className="text-sm text-muted-foreground">جمعية موثوقة</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                  {charities.reduce((acc, c) => acc + c.booksNeeded, 0)}
                </div>
                <div className="text-sm text-muted-foreground">كتاب مطلوب</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                  {charities.reduce((acc, c) => acc + c.booksReceived, 0)}
                </div>
                <div className="text-sm text-muted-foreground">كتاب تم استلامه</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">+5000</div>
                <div className="text-sm text-muted-foreground">طالب مستفيد</div>
              </CardContent>
            </Card>
          </div>

          {/* Charities Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {charities.map((charity) => {
              const progress = Math.round((charity.booksReceived / charity.booksNeeded) * 100)

              return (
                <Card key={charity.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-20 h-20 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                        <Image
                          src={charity.logo || "/placeholder.svg"}
                          alt={charity.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-xl text-foreground">{charity.name}</h3>
                          {charity.verified && <CheckCircle2 className="w-5 h-5 text-primary" />}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                          <MapPin className="w-4 h-4" />
                          {charity.location}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          جمعية موثوقة
                        </Badge>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{charity.description}</p>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-muted-foreground">التقدم في جمع الكتب</span>
                        <span className="font-medium text-foreground">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                        <span>تم استلام {charity.booksReceived} كتاب</span>
                        <span>الهدف: {charity.booksNeeded} كتاب</span>
                      </div>
                    </div>

                    {/* Needed Books Preview */}
                    <div className="bg-muted/50 rounded-xl p-3 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">الكتب المطلوبة:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {charity.neededBooks.slice(0, 3).map((book, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {book.subject} - {book.grade.replace("الصف ", "")}
                          </Badge>
                        ))}
                        {charity.neededBooks.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{charity.neededBooks.length - 3} أخرى
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Contact & Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        <a
                          href={`tel:${charity.phone}`}
                          className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover:bg-muted-foreground/10 transition-colors"
                          aria-label="اتصل"
                        >
                          <Phone className="w-4 h-4 text-muted-foreground" />
                        </a>
                        <a
                          href={`mailto:${charity.email}`}
                          className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover:bg-muted-foreground/10 transition-colors"
                          aria-label="أرسل بريد"
                        >
                          <Mail className="w-4 h-4 text-muted-foreground" />
                        </a>
                        {charity.website && (
                          <a
                            href={charity.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover:bg-muted-foreground/10 transition-colors"
                            aria-label="زيارة الموقع"
                          >
                            <Globe className="w-4 h-4 text-muted-foreground" />
                          </a>
                        )}
                      </div>
                      <Button asChild>
                        <Link href={`/charities/${charity.id}`} className="flex items-center gap-2">
                          تبرع الآن
                          <ArrowLeft className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
