"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, RefreshCw, Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">كتابي</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              الرئيسية
            </Link>
            <Link href="/books" className="text-muted-foreground hover:text-primary transition-colors">
              تصفح الكتب
            </Link>
            <Link href="/charities" className="text-muted-foreground hover:text-primary transition-colors">
              الجمعيات الخيرية
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/request" className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                اطلب كتاب
              </Link>
            </Button>
            <Button asChild>
              <Link href="/donate" className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                تبرع / بادل
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-foreground font-medium" onClick={() => setIsMenuOpen(false)}>
                الرئيسية
              </Link>
              <Link href="/books" className="text-muted-foreground" onClick={() => setIsMenuOpen(false)}>
                تصفح الكتب
              </Link>
              <Link href="/charities" className="text-muted-foreground" onClick={() => setIsMenuOpen(false)}>
                الجمعيات الخيرية
              </Link>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="outline" asChild className="w-full bg-transparent">
                  <Link href="/request" className="flex items-center justify-center gap-2">
                    <Heart className="w-4 h-4" />
                    اطلب كتاب
                  </Link>
                </Button>
                <Button asChild className="w-full">
                  <Link href="/donate" className="flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    تبرع / بادل
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
