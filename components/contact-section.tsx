"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Instagram, Send } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function ContactSection() {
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

  return (
    <section  ref={sectionRef} className="py-20 bg-background">
      <div className="container px-4">
        <div
          className={`max-w-5xl mx-auto space-y-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Контакты</h2>
            <p className="text-lg text-muted-foreground text-balance">Свяжитесь с нами удобным способом</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <Card className="p-8 space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Наш офис</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Адрес</div>
                    <div className="text-muted-foreground">г. Бишкек, Сагынбая Манасчы, 106</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">WhatsApp</div>
                    <a
                      href="https://wa.me/996705686855"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +996 705 68 68 55
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <div className="font-semibold text-foreground">Социальные сети</div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a
                      href="https://instagram.com/u.study_kg"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a href="https://t.me/ustudy_kg" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                      <Send className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                    asChild
                  >
                    <a
                      href="https://wa.me/996705686855"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </Card>

            {/* Map */}
            <Card className="p-0 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.0234567890123!2d74.6!3d42.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDUyJzEzLjIiTiA3NMKwMzYnMDAuMCJF!5e0!3m2!1sen!2skg!4v1234567890123!5m2!1sen!2skg"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="U.STUDY Office Location"
              />
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container px-4 mt-20">
        <div className="max-w-5xl mx-auto pt-8 border-t border-border text-center text-muted-foreground">
          <p>© 2025 U.STUDY. Все права защищены.</p>
          <p className="mt-2 text-sm">Образовательное агентство по обучению в Малайзии</p>
        </div>
      </div>
    </section>
  )
}
