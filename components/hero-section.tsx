"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, GraduationCap, Globe, Award } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToForm = () => {
    document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/malaysia-hero.jpg"
          alt="Petronas Towers Malaysia"
          fill
          className="object-cover"
          priority
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-accent/80" />
      </div>

      <div className="container px-4 py-32 relative z-10">
        <div
          className={`max-w-5xl mx-auto text-center space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Main heading */}
          <div className="space-y-4">
            <div className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4">
              🎓 Официальный представитель университетов Малайзии
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white text-balance leading-tight">
              Образование мирового уровня в Малайзии
            </h1>
            <p className="text-xl md:text-2xl text-white/95 text-balance max-w-3xl mx-auto leading-relaxed">
              Получите международный диплом, изучайте английский язык и стройте успешную карьеру с гарантией визы 100%
            </p>
          </div>

          {/* Key features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <GraduationCap className="w-12 h-12 text-white mb-4 mx-auto" />
              <h3 className="text-white font-bold text-lg mb-2">100% Виза</h3>
              <p className="text-white/90 text-sm">Гарантируем получение студенческой визы</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <Globe className="w-12 h-12 text-white mb-4 mx-auto" />
              <h3 className="text-white font-bold text-lg mb-2">Международный диплом</h3>
              <p className="text-white/90 text-sm">Признается во всем мире</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <Award className="w-12 h-12 text-white mb-4 mx-auto" />
              <h3 className="text-white font-bold text-lg mb-2">Гранты до 50%</h3>
              <p className="text-white/90 text-sm">Стипендии и скидки на обучение</p>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              onClick={scrollToForm}
              className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-7 shadow-2xl font-semibold"
            >
              Получить консультацию бесплатно
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm text-lg px-10 py-7 font-semibold"
            >
              Узнать подробнее
            </Button>
          </div>

          {/* Scroll indicator */}
          <div className="pt-16 animate-bounce">
            <ArrowDown className="w-8 h-8 text-white/70 mx-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
