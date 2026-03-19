"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { CheckCircle2 } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const highlights = [
  "Gestão completa da mão de obra",
  "Aquisição estratégica de materiais",
  "Coordenação de cronogramas",
  "Controle de qualidade rigoroso",
  "Segurança em todas as etapas",
  "Entrega dentro do prazo",
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      )

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      )

      // Highlights stagger animation
      gsap.fromTo(
        contentRef.current?.querySelectorAll(".highlight-item") || [],
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
              Sobre a Zenitt
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight text-balance">
              Excelência em{" "}
              <span className="text-gold-gradient">execução de obras</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Somos o elo entre o projeto arquitetônico e a sua concretização. 
              Com anos de experiência no mercado, atuamos como responsáveis técnicos 
              pela execução de obras de alto padrão, garantindo que cada detalhe seja 
              executado com perfeição.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Nossa missão é transformar sonhos em espaços reais, gerenciando todos 
              os aspectos da construção: desde a gestão da equipe até a entrega final, 
              sempre com foco em qualidade, segurança e cumprimento de prazos.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="highlight-item flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image/Visual */}
          <div ref={imageRef} className="relative">
            <div className="aspect-[4/5] bg-secondary rounded-sm overflow-hidden relative">
              {/* Placeholder for construction image */}
              <div className="absolute inset-0 bg-gradient-to-br from-dark-brown-light to-background flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 border-2 border-primary/30 rounded-full flex items-center justify-center">
                    <span className="text-4xl font-serif font-bold text-gold-gradient">Z</span>
                  </div>
                  <p className="text-muted-foreground text-sm tracking-wide uppercase">
                    Construindo o futuro
                  </p>
                </div>
              </div>
              
              {/* Decorative frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-primary/20 rounded-sm -z-10" />
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-sm">
              <span className="text-4xl font-serif font-bold block">15+</span>
              <span className="text-xs tracking-wide uppercase">Anos de Experiência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
