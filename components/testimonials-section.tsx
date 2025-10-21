"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"

const testimonials = [
  {
    name: "Айгерим Токтогулова",
    country: "Кыргызстан",
    flag: "🇰🇬",
    image: "/kyrgyz-female-student.jpg",
    text: "Благодаря U.STUDY я поступила в университет INTI без проблем. Весь процесс был организован профессионально, получила визу с первого раза!",
    rating: 5,
  },
  {
    name: "Нурлан Абдуллаев",
    country: "Казахстан",
    flag: "🇰🇿",
    image: "/kazakh-male-student.jpg",
    text: "Отличное агентство! Помогли с выбором университета, оформлением документов и визой. Сейчас учусь в Малайзии и очень доволен.",
    rating: 5,
  },
  {
    name: "Малика Рахимова",
    country: "Узбекистан",
    flag: "🇺🇿",
    image: "/uzbek-female-student.jpg",
    text: "U.STUDY - лучшее решение для тех, кто хочет учиться за границей. Профессиональная команда, быстрое оформление, доступные цены.",
    rating: 5,
  },
  {
    name: "Азамат Мамедов",
    country: "Туркменистан",
    flag: "🇹🇲",
    image: "/turkmen-male-student.jpg",
    text: "Спасибо U.STUDY за помощь в поступлении! Все было организовано на высшем уровне. Рекомендую всем, кто мечтает учиться в Малайзии.",
    rating: 5,
  },
]

export function TestimonialsSection() {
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
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return ( 
    <section id="testimonials" ref={sectionRef} className="py-20 bg-background">
      <div className="container px-4">
        <div
          className={`max-w-5xl mx-auto space-y-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Отзывы наших студентов</h2>
            <p className="text-lg text-muted-foreground text-balance">Истории успеха студентов из стран СНГ</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className={`p-8 md:p-12 transition-all duration-500 ${
                    currentSlide === index ? "opacity-100 block" : "opacity-0 hidden"
                  }`}
                >
                  <div className="flex flex-col items-center text-center space-y-6">
                    <Avatar className="w-24 h-24 border-4 border-primary/20">
                      <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                      <AvatarFallback className="text-2xl">{testimonial.flag}</AvatarFallback>
                    </Avatar>

                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    <blockquote className="text-lg md:text-xl text-foreground leading-relaxed max-w-2xl">
                      "{testimonial.text}"
                    </blockquote>

                    <div>
                      <div className="font-bold text-foreground text-lg">{testimonial.name}</div>
                      <div className="text-muted-foreground flex items-center gap-2 justify-center">
                        <span>{testimonial.flag}</span>
                        <span>{testimonial.country}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full bg-transparent">
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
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
