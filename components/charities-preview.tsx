import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, ArrowLeft, BookOpen } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const charities = [
  {
    id: "1",
    name: "جمعية رسالة",
    logo: "/resala-charity-logo.jpg",
    location: "القاهرة",
    booksNeeded: 150,
    description: "نحتاج كتب للمراحل الابتدائية والإعدادية",
  },
  {
    id: "2",
    name: "مؤسسة مصر الخير",
    logo: "/misr-elkheir-foundation-logo.jpg",
    location: "الجيزة",
    booksNeeded: 200,
    description: "حملة جمع كتب للقرى الأكثر احتياجاً",
  },
  {
    id: "3",
    name: "جمعية الأورمان",
    logo: "/orman-charity-logo.jpg",
    location: "مصر",
    booksNeeded: 100,
    description: "مطلوب كتب ثانوية لأبناء الأسر المحتاجة",
  },
]

export function CharitiesPreview() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-6 h-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">الجمعيات الخيرية</h2>
            </div>
            <p className="text-muted-foreground">ساهم معنا في توفير الكتب للطلاب المحتاجين عبر الجمعيات الموثوقة</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/charities" className="flex items-center gap-2">
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charities.map((charity) => (
            <Card key={charity.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                    <Image
                      src={charity.logo || "/placeholder.svg"}
                      alt={charity.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{charity.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {charity.location}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{charity.description}</p>

                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    مطلوب {charity.booksNeeded} كتاب
                  </Badge>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/charities/${charity.id}`}>تبرع الآن</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
