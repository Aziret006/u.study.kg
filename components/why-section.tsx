"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, DollarSign, Award, GraduationCap, Shield } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const reasons = [
  {
    icon: DollarSign,
    title: "Доступная стоимость обучения",
    description:
      "Качественное образование по доступным ценам. Стоимость обучения значительно ниже, чем в Европе или США, при высоком качестве образования.",
  },
  {
    icon: Award,
    title: "Международные дипломы",
    description:
      "Дипломы признаются во всем мире. Малайзийские университеты имеют международную аккредитацию и партнерства с ведущими вузами.",
  },
  {
    icon: GraduationCap,
    title: "Без экзаменов",
    description:
      "Поступление без вступительных экзаменов. Достаточно аттестата о среднем образовании для начала обучения.",
  },
  {
    icon: Shield,
    title: "Гарантия визы",
    description:
      "100% гарантия получения студенческой визы. Мы берем на себя все вопросы оформления документов и получения визы.",
  },
]

export function WhySection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % reasons.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reasons.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reasons.length) % reasons.length)
  }

  return (
    <section id="why-malaysia" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container px-4">
        <div
          className={`max-w-5xl mx-auto space-y-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Почему Малайзия и U.STUDY?</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Преимущества обучения в Малайзии с нашей поддержкой
            </p>
          </div>

          <div className="relative">
            <Card className="p-8 md:p-12 min-h-[300px] flex items-center">
              <div className="w-full">
                {reasons.map((reason, index) => {
                  const Icon = reason.icon
                  return (
                    <div
                      key={index}
                      className={`transition-all duration-500 ${
                        currentSlide === index ? "opacity-100 block" : "opacity-0 hidden"
                      }`}
                    >
                      <div className="flex flex-col items-center text-center space-y-6">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground">{reason.title}</h3>
                        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">{reason.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Navigation buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full bg-transparent">
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Dots indicator */}
              <div className="flex items-center gap-2">
                {reasons.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentSlide === index ? "bg-primary w-8" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full bg-transparent">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
