import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, User, Building2, RefreshCw, Heart, Search } from "lucide-react"
import type { Book } from "@/lib/data"
import Link from "next/link"
import Image from "next/image"

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  const getTypeIcon = () => {
    switch (book.type) {
      case "تبرع":
        return <Heart className="w-3 h-3" />
      case "تبادل":
        return <RefreshCw className="w-3 h-3" />
      case "طلب":
        return <Search className="w-3 h-3" />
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

  return (
    <Link href={`/book/${book.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
        <div className="relative aspect-[3/4] bg-muted overflow-hidden">
          <Image
            src={book.image || "/placeholder.svg"}
            alt={book.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className={`${getTypeColor()} flex items-center gap-1`}>
              {getTypeIcon()}
              {book.type}
            </Badge>
          </div>
          {book.userType === "جمعية" && (
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className="bg-primary text-primary-foreground">
                <Building2 className="w-3 h-3 ml-1" />
                جمعية خيرية
              </Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">{book.grade}</p>

          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="secondary" className="text-xs">
              {book.subject}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {book.condition}
            </Badge>
          </div>

          {book.exchangeFor && (
            <p className="text-xs text-primary mb-3 bg-primary/5 p-2 rounded-lg">يريد تبادله بـ: {book.exchangeFor}</p>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
            <div className="flex items-center gap-1">
              {book.userType === "جمعية" ? <Building2 className="w-3 h-3" /> : <User className="w-3 h-3" />}
              <span>{book.userName}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{book.location.split(" - ")[0]}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
            <Clock className="w-3 h-3" />
            <span>{book.createdAt}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
