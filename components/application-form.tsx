"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect, useRef } from "react"
import { Send } from "lucide-react"

export function ApplicationForm() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    program: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!formData.name || !formData.phone || !formData.city || !formData.program) {
      alert("Пожалуйста, заполните все поля")
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Prepare WhatsApp message
    const message = `Здравствуйте! Я отправил заявку на сайте U.STUDY и хочу получить консультацию по обучению в Малайзии.

Мои данные:
Имя: ${formData.name}
Телефон: ${formData.phone}
Город: ${formData.city}
Направление: ${formData.program}`

    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/996705686855?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    setIsSubmitting(false)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container px-4">
        <div
          className={`max-w-2xl mx-auto space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Оставьте заявку</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Заполните форму и мы свяжемся с вами в WhatsApp для консультации
            </p>
          </div>

          <Card className="p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Имя *</Label>
                <Input
                  id="name"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Номер телефона *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+996 XXX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">Город *</Label>
                <Input
                  id="city"
                  placeholder="Ваш город"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="program">Выбор направления *</Label>
                <Select
                  value={formData.program}
                  onValueChange={(value) => setFormData({ ...formData, program: value })}
                  required
                >
                  <SelectTrigger id="program">
                    <SelectValue placeholder="Выберите направление" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bachelor">Бакалавриат</SelectItem>
                    <SelectItem value="master">Магистратура</SelectItem>
                    <SelectItem value="language">Языковые курсы</SelectItem>
                    <SelectItem value="foundation">Foundation программа</SelectItem>
                    <SelectItem value="diploma">Диплом</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full text-lg py-6" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Отправка..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Отправить заявку
                  </>
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                После отправки вы будете перенаправлены в WhatsApp для консультации
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}
