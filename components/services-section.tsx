"use client"

import { Card } from "@/components/ui/card"
import { FileCheck, Plane, Home, BookOpen, CreditCard, Users } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: FileCheck,
      title: "Подготовка документов",
      description: "Помогаем собрать и оформить все необходимые документы для поступления",
    },
    {
      icon: BookOpen,
      title: "Выбор программы",
      description: "Подбираем университет и программу обучения под ваши цели и бюджет",
    },
    {
      icon: Plane,
      title: "Оформление визы",
      description: "Гарантируем получение студенческой визы в Малайзию",
    },
    {
      icon: Home,
      title: "Поиск жилья",
      description: "Помогаем найти комфортное и доступное жилье рядом с университетом",
    },
    {
      icon: CreditCard,
      title: "Финансовая поддержка",
      description: "Консультируем по грантам, стипендиям и способам оплаты обучения",
    },
    {
      icon: Users,
      title: "Сопровождение",
      description: "Поддерживаем вас на всех этапах - от подачи до прибытия в Малайзию",
    },
  ]

  return (
    <section className="py-24 bg-linear-to-br from-primary/5 via-background to-accent/5">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            Наши услуги
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Полное сопровождение от А до Я
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            Мы берем на себя все заботы по организации вашего обучения за рубежом
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
