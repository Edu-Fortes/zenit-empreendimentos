"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { 
  Building2, 
  ClipboardCheck, 
  Users, 
  Package, 
  CalendarClock, 
  Shield 
} from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    icon: Building2,
    title: "Execução Técnica",
    description:
      "Transformamos o projeto arquitetônico em realidade, coordenando todas as etapas da construção com precisão técnica.",
  },
  {
    icon: Users,
    title: "Gestão de Mão de Obra",
    description:
      "Selecionamos, contratamos e gerenciamos equipes qualificadas para garantir a excelência em cada serviço.",
  },
  {
    icon: Package,
    title: "Compra de Materiais",
    description:
      "Negociamos e adquirimos os melhores materiais com custo-benefício otimizado, sem comprometer a qualidade.",
  },
  {
    icon: CalendarClock,
    title: "Coordenação de Cronograma",
    description:
      "Planejamos e controlamos cada etapa da obra para garantir entregas dentro do prazo estabelecido.",
  },
  {
    icon: ClipboardCheck,
    title: "Controle de Qualidade",
    description:
      "Monitoramos rigorosamente cada detalhe para assegurar acabamentos impecáveis e durabilidade.",
  },
  {
    icon: Shield,
    title: "Segurança na Obra",
    description:
      "Implementamos normas de segurança rigorosas, protegendo trabalhadores e garantindo conformidade legal.",
  },
]

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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

      // Cards stagger animation
      gsap.fromTo(
        cardsRef.current?.children || [],
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className="py-24 md:py-32 bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Soluções completas para{" "}
            <span className="text-gold-gradient">sua obra</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Da fundação ao acabamento, oferecemos uma gestão completa que 
            garante a qualidade e eficiência em todas as etapas da construção.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-8 bg-card border border-border rounded-sm hover:border-primary/50 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover decoration */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
