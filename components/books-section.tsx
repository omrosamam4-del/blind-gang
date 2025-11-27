"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookCard } from "@/components/book-card"
import { books, grades, subjects } from "@/lib/data"
import { Search, Filter, Heart, RefreshCw, BookOpen } from "lucide-react"
import Link from "next/link"

export function BooksSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGrade, setSelectedGrade] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedSubject, setSelectedSubject] = useState<string>("all")

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.includes(searchQuery) || book.subject.includes(searchQuery) || book.grade.includes(searchQuery)
    const matchesGrade = selectedGrade === "all" || book.grade === selectedGrade
    const matchesType = selectedType === "all" || book.type === selectedType
    const matchesSubject = selectedSubject === "all" || book.subject === selectedSubject

    return matchesSearch && matchesGrade && matchesType && matchesSubject
  })

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">أحدث الكتب</h2>
            <p className="text-muted-foreground">تصفح الكتب المتاحة للتبرع والتبادل</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/books" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              عرض الكل
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-2xl border border-border p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="ابحث عن كتاب..."
                className="pr-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Type Filter */}
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full sm:w-[140px]">
                  <Filter className="w-4 h-4 ml-2" />
                  <SelectValue placeholder="النوع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">الكل</SelectItem>
                  <SelectItem value="تبرع">
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-green-600" />
                      تبرع
                    </span>
                  </SelectItem>
                  <SelectItem value="تبادل">
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-blue-600" />
                      تبادل
                    </span>
                  </SelectItem>
                  <SelectItem value="طلب">
                    <span className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-orange-600" />
                      طلب
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>

              {/* Grade Filter */}
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="الصف الدراسي" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل الصفوف</SelectItem>
                  {grades.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Subject Filter */}
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="المادة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">كل المواد</SelectItem>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">لا توجد نتائج</h3>
            <p className="text-muted-foreground mb-6">جرب تغيير معايير البحث أو أضف كتابك الآن</p>
            <Button asChild>
              <Link href="/donate">أضف كتاب جديد</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
