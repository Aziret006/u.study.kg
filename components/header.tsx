"use client"

import { Button } from "@/components/ui/button"
import { Phone, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const handleWhatsApp = () => {
    window.open("https://wa.me/996705686855", "_blank")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <div className="w-14 h-14 rounded-full bg-primary shadow-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">U.S</span>
            </div>
            <div>
              <div className={`font-bold text-xl ${isScrolled ? "text-primary" : "text-white"}`}>U.STUDY</div>
              <div className={`text-xs ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}>
                Образование в Малайзии
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              О нас
            </button>
            <button
              onClick={() => scrollToSection("why-malaysia")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              Почему Малайзия
            </button>
            <button
              onClick={() => scrollToSection("universities")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              Университеты
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              Отзывы
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              Контакты
            </button>
          </nav>

          {/* CTA Button */}
          <Button onClick={handleWhatsApp} size="lg" className="hidden lg:flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Связаться с нами
          </Button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen
              ? `${isScrolled ? "max-h-96 rounded-lg" : "max-h-96 bg-[#0063ba] rounded-lg"}`
              : "max-h-0 opacity-100"
          }`}
        >
          <nav className="flex flex-col gap-4 py-6 border-t border-border/10">
            <button
              onClick={() => scrollToSection("about")}
              className={`font-medium text-left px-4 py-2 rounded-lg transition-colors ${
                isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
            >
              О нас
            </button>
            <button
              onClick={() => scrollToSection("why-malaysia")}
              className={`font-medium text-left px-4 py-2 rounded-lg transition-colors ${
                isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
            >
              Почему Малайзия
            </button>
            <button
              onClick={() => scrollToSection("universities")}
              className={`font-medium text-left px-4 py-2 rounded-lg transition-colors ${
                isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
            >
              Университеты
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className={`font-medium text-left px-4 py-2 rounded-lg transition-colors ${
                isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
            >
              Отзывы
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`font-medium text-left px-4 py-2 rounded-lg transition-colors ${
                isScrolled ? "text-foreground hover:bg-accent" : "text-white hover:bg-white/10"
              }`}
            >
              Контакты
            </button>
            <Button onClick={handleWhatsApp} size="lg" className="mx-4 mt-2">
              <Phone className="w-4 h-4 mr-2" />
              Связаться с нами
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
