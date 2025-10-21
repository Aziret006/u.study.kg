"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Star, TrendingUp } from "lucide-react"
import Image from "next/image"

export function UniversitiesSection() {
  const universities = [
    {
      name: "INTI International University",
      location: "Nilai, Negeri Sembilan",
      ranking: "Top 5% в Малайзии",
      programs: "Бизнес, IT, Инженерия",
      image: "/inti-university.jpg",
      features: ["Стипендии до 50%", "Программы на английском", "Международное признание"],
    },
    {
      name: "Taylor's University",
      location: "Subang Jaya, Selangor",
      ranking: "QS 5 Stars",
      programs: "Медицина, Архитектура, Бизнес",
      image: "/taylors-university.jpg",
      features: ["Топ университет Малайзии", "Современный кампус", "Карьерная поддержка"],
    },
    {
      name: "Sunway University",
      location: "Bandar Sunway, Selangor",
      ranking: "QS 5 Stars",
      programs: "Психология, Право, IT",
      image: "/sunway-university.jpg",
      features: ["Гранты для иностранцев", "Практика в компаниях", "Развитая инфраструктура"],
    },
  ]

  const scrollToForm = () => {
    document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="universities" className="py-24 bg-background">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            Университеты-партнеры
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Лучшие университеты Малайзии
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Мы работаем с ведущими университетами, которые предлагают качественное образование и международное признание
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {universities.map((uni, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={uni.image || "/placeholder.svg"}
                  alt={uni.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current" />
                  {uni.ranking}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{uni.name}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4" />
                    {uni.location}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="font-medium">{uni.programs}</span>
                </div>
                <div className="space-y-2">
                  {uni.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button onClick={scrollToForm} className="w-full bg-transparent" variant="outline">
                  Узнать больше
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button onClick={scrollToForm} size="lg" className="px-10 py-6 text-lg">
            Подобрать университет для меня
          </Button>
        </div>
      </div>
    </section>
  )
}
