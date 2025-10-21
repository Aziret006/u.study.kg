"use client"

import { useEffect, useState, useRef } from "react"
import { Users, GraduationCap, Building2, Award } from "lucide-react"

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    {
      icon: Users,
      value: "6,229",
      label: "Довольных студентов",
      color: "text-primary",
    },
    {
      icon: GraduationCap,
      value: "100%",
      label: "Гарантия визы",
      color: "text-accent",
    },
    {
      icon: Building2,
      value: "50+",
      label: "Университетов-партнеров",
      color: "text-secondary",
    },
    {
      icon: Award,
      value: "5 лет",
      label: "Опыта работы",
      color: "text-primary",
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 delay-${index * 100} ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
