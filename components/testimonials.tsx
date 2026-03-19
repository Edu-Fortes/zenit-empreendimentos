"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const testimonials = [
  {
    id: 1,
    name: "Ricardo Mendes",
    role: "Empresário",
    location: "Alto da Boa Vista, SP",
    content:
      "A Zenitt superou todas as nossas expectativas. A atenção aos detalhes e o compromisso com os prazos foram excepcionais. Nossa casa ficou exatamente como sonhamos.",
    rating: 5,
  },
  {
    id: 2,
    name: "Fernanda Oliveira",
    role: "Arquiteta",
    location: "Alphaville, SP",
    content:
      "Trabalhar com a Zenitt foi uma parceria perfeita. A execução técnica impecável traduziu nosso projeto com precisão, respeitando cada detalhe do design original.",
    rating: 5,
  },
  {
    id: 3,
    name: "Carlos Alberto Santos",
    role: "Médico",
    location: "Jardins, SP",
    content:
      "Profissionalismo do início ao fim. A gestão da obra foi transparente e eficiente. Recomendo a Zenitt para quem busca qualidade e seriedade na construção.",
    rating: 5,
  },
  {
    id: 4,
    name: "Marina Costa",
    role: "Empresária",
    location: "Morumbi, SP",
    content:
      "A entrega foi pontual e a qualidade dos acabamentos é impressionante. A equipe da Zenitt demonstrou expertise em cada etapa da construção.",
    rating: 5,
  },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section
      id="depoimentos"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
            Depoimentos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            O que nossos{" "}
            <span className="text-gold-gradient">clientes dizem</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A satisfação de nossos clientes é o nosso maior indicador de sucesso.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card border border-border rounded-sm p-8 md:p-12">
            {/* Quote icon */}
            <Quote className="absolute top-8 right-8 w-16 h-16 text-primary/10" />

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-primary fill-primary"
                />
              ))}
            </div>

            {/* Content */}
            <blockquote className="text-xl md:text-2xl font-serif leading-relaxed mb-8 text-foreground">
              &ldquo;{testimonials[activeIndex].content}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xl font-serif font-bold text-primary">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[activeIndex].role} • {testimonials[activeIndex].location}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 border border-border rounded-sm flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 border border-border rounded-sm flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-6 bg-primary"
                      : "bg-border hover:bg-primary/50"
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border/50">
          {[
            { value: "50+", label: "Projetos Entregues" },
            { value: "100%", label: "Clientes Satisfeitos" },
            { value: "15+", label: "Anos de Experiência" },
            { value: "0", label: "Atrasos na Entrega" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-3xl md:text-4xl font-serif font-bold text-gold-gradient block mb-2">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
