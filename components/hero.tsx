"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ArrowDown, Award, Clock, Shield } from "lucide-react"

const stats = [
  { icon: Award, value: "15+", label: "Anos de Experiência" },
  { icon: Clock, value: "100%", label: "Entregas no Prazo" },
  { icon: Shield, value: "50+", label: "Projetos Entregues" },
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const decorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

      // Animate decorative elements
      tl.fromTo(
        decorRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.5 },
        0
      )

      // Split heading animation
      const headingChars = headingRef.current?.querySelectorAll(".word")
      if (headingChars) {
        tl.fromTo(
          headingChars,
          { opacity: 0, y: 80, rotateX: -90 },
          { opacity: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.15 },
          0.3
        )
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.8
      )

      // CTA buttons
      tl.fromTo(
        ctaRef.current?.children || [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
        1
      )

      // Stats
      tl.fromTo(
        statsRef.current?.children || [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
        1.2
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background decoration */}
      <div
        ref={decorRef}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,oklch(0.75_0.12_85/0.05),transparent_50%)]" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(oklch(0.30_0.03_50/0.3)_1px,transparent_1px),linear-gradient(90deg,oklch(0.30_0.03_50/0.3)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_40%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-primary/30 rounded-full mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary">
              Execução de Obras de Alto Padrão
            </span>
          </div>

          {/* Main heading */}
          <h1
            ref={headingRef}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-8 perspective-1000"
          >
            <span className="word inline-block">Transformamos</span>{" "}
            <span className="word inline-block text-gold-gradient">projetos</span>{" "}
            <span className="word inline-block">em</span>{" "}
            <span className="word inline-block text-gold-gradient">realidade</span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Responsável técnico pela execução de obras, garantindo qualidade, 
            segurança e pontualidade em cada entrega. Sua visão, nossa expertise.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link
              href="#contato"
              className="group px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wide uppercase rounded-sm hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
            >
              Solicitar Orçamento
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </Link>
            <Link
              href="#portfolio"
              className="px-8 py-4 border border-primary/50 text-foreground font-medium tracking-wide uppercase rounded-sm hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              Ver Portfólio
            </Link>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-12 border-t border-border/50"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-3">
                <stat.icon className="w-8 h-8 text-primary" />
                <span className="text-3xl md:text-4xl font-serif font-bold text-gold-gradient">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground tracking-wide uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Scroll</span>
        <ArrowDown size={20} className="text-primary" />
      </div>
    </section>
  )
}
