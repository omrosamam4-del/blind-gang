"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { grades, subjects, cities } from "@/lib/data"
import { Heart, RefreshCw, Send, CheckCircle2, Upload, BookOpen } from "lucide-react"

export default function DonateBookPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    bookTitle: "",
    subject: "",
    grade: "",
    condition: "",
    type: "تبرع",
    exchangeFor: "",
    city: "",
    area: "",
    name: "",
    phone: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Donate form submitted:", formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16 px-4">
          <Card className="max-w-md w-full text-center">
            <CardContent className="pt-8 pb-8">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">شكراً لك على كرمك!</h2>
              <p className="text-muted-foreground mb-6">
                تم إضافة كتابك بنجاح. سيتمكن الطلاب المحتاجون من رؤيته والتواصل معك.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  إضافة كتاب آخر
                </Button>
                <Button asChild>
                  <a href="/">العودة للرئيسية</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">تبرع أو بادل بكتاب</h1>
              <p className="text-muted-foreground">ساعد طالب محتاج بالتبرع بكتابك أو بادله بكتاب آخر</p>
            </div>

            {/* Form Card */}
            <Card>
              <CardHeader>
                <CardTitle>بيانات الكتاب</CardTitle>
                <CardDescription>أدخل تفاصيل الكتاب الذي تريد التبرع به أو مبادلته</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Type Selection */}
                  <div className="space-y-3">
                    <Label>نوع العرض *</Label>
                    <RadioGroup
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value })}
                      className="grid grid-cols-2 gap-4"
                    >
                      <div>
                        <RadioGroupItem value="تبرع" id="donate" className="peer sr-only" />
                        <Label
                          htmlFor="donate"
                          className="flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-card p-4 cursor-pointer hover:bg-muted transition-colors peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                        >
                          <Heart className="w-5 h-5 text-green-600" />
                          <span className="font-medium">تبرع مجاني</span>
                        </Label>
                      </div>
                      <div>
                        <RadioGroupItem value="تبادل" id="exchange" className="peer sr-only" />
                        <Label
                          htmlFor="exchange"
                          className="flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-card p-4 cursor-pointer hover:bg-muted transition-colors peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                        >
                          <RefreshCw className="w-5 h-5 text-blue-600" />
                          <span className="font-medium">تبادل</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Book Details Section */}
                  <div className="space-y-4 border-t border-border pt-6">
                    <h3 className="font-semibold text-foreground">تفاصيل الكتاب</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="bookTitle">اسم الكتاب *</Label>
                        <Input
                          id="bookTitle"
                          placeholder="مثال: كتاب اللغة العربية"
                          required
                          value={formData.bookTitle}
                          onChange={(e) => setFormData({ ...formData, bookTitle: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">المادة *</Label>
                        <Select
                          required
                          value={formData.subject}
                          onValueChange={(value) => setFormData({ ...formData, subject: value })}
                        >
                          <SelectTrigger id="subject">
                            <SelectValue placeholder="اختر المادة" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="grade">الصف الدراسي *</Label>
                        <Select
                          required
                          value={formData.grade}
                          onValueChange={(value) => setFormData({ ...formData, grade: value })}
                        >
                          <SelectTrigger id="grade">
                            <SelectValue placeholder="اختر الصف الدراسي" />
                          </SelectTrigger>
                          <SelectContent>
                            {grades.map((grade) => (
                              <SelectItem key={grade} value={grade}>
                                {grade}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="condition">حالة الكتاب *</Label>
                        <Select
                          required
                          value={formData.condition}
                          onValueChange={(value) => setFormData({ ...formData, condition: value })}
                        >
                          <SelectTrigger id="condition">
                            <SelectValue placeholder="اختر الحالة" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="جديد">جديد</SelectItem>
                            <SelectItem value="جيد جداً">جيد جداً</SelectItem>
                            <SelectItem value="جيد">جيد</SelectItem>
                            <SelectItem value="مقبول">مقبول</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Exchange For - Only show if type is تبادل */}
                    {formData.type === "تبادل" && (
                      <div className="space-y-2 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800">
                        <Label htmlFor="exchangeFor" className="text-blue-700 dark:text-blue-400">
                          ما الكتاب الذي تريده بالمقابل؟ *
                        </Label>
                        <Input
                          id="exchangeFor"
                          placeholder="مثال: كتاب الفيزياء للصف الثالث الثانوي"
                          required={formData.type === "تبادل"}
                          value={formData.exchangeFor}
                          onChange={(e) => setFormData({ ...formData, exchangeFor: e.target.value })}
                        />
                      </div>
                    )}

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label>صورة الكتاب (اختياري)</Label>
                      <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                        <p className="text-sm text-muted-foreground">اضغط لرفع صورة أو اسحب الملف هنا</p>
                        <p className="text-xs text-muted-foreground mt-1">PNG, JPG حتى 5MB</p>
                      </div>
                    </div>
                  </div>

                  {/* Location Section */}
                  <div className="border-t border-border pt-6">
                    <h3 className="font-semibold text-foreground mb-4">الموقع</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">المحافظة *</Label>
                        <Select
                          required
                          value={formData.city}
                          onValueChange={(value) => setFormData({ ...formData, city: value })}
                        >
                          <SelectTrigger id="city">
                            <SelectValue placeholder="اختر المحافظة" />
                          </SelectTrigger>
                          <SelectContent>
                            {cities.map((city) => (
                              <SelectItem key={city} value={city}>
                                {city}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="area">المنطقة</Label>
                        <Input
                          id="area"
                          placeholder="مثال: مدينة نصر"
                          value={formData.area}
                          onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact Section */}
                  <div className="border-t border-border pt-6">
                    <h3 className="font-semibold text-foreground mb-4">بيانات التواصل</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">الاسم *</Label>
                        <Input
                          id="name"
                          placeholder="اسمك الكامل"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">رقم الهاتف *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="01xxxxxxxxx"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="border-t border-border pt-6">
                    <div className="space-y-2">
                      <Label htmlFor="description">وصف الكتاب (اختياري)</Label>
                      <Textarea
                        id="description"
                        placeholder="أضف أي تفاصيل إضافية عن حالة الكتاب..."
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full" size="lg">
                    <Send className="w-4 h-4 ml-2" />
                    {formData.type === "تبرع" ? "نشر التبرع" : "نشر عرض التبادل"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
