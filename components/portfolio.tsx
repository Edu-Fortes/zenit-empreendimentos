"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const projects = [
  {
    id: 1,
    title: "Residência Alto da Boa Vista",
    category: "Residencial",
    area: "450m²",
    year: "2024",
    description: "Casa contemporânea com amplos espaços integrados e acabamentos de luxo.",
  },
  {
    id: 2,
    title: "Casa Jardins",
    category: "Residencial",
    area: "380m²",
    year: "2023",
    description: "Projeto moderno com foco em sustentabilidade e iluminação natural.",
  },
  {
    id: 3,
    title: "Residência Alphaville",
    category: "Residencial",
    area: "520m²",
    year: "2023",
    description: "Mansão com piscina infinity, automação completa e paisagismo exclusivo.",
  },
  {
    id: 4,
    title: "Casa de Campo",
    category: "Residencial",
    area: "600m²",
    year: "2022",
    description: "Refúgio de campo com arquitetura rústica moderna e vista panorâmica.",
  },
]

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const projectsRef = useRef<HTMLDivElement>(null)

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

      gsap.fromTo(
        projectsRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: projectsRef.current,
            start: "top 80%",
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
              Portfólio
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-balance">
              Projetos que{" "}
              <span className="text-gold-gradient">entregamos</span>
            </h2>
          </div>
          
          {/* Navigation arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevProject}
              className="w-12 h-12 border border-border rounded-sm flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Projeto anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextProject}
              className="w-12 h-12 border border-border rounded-sm flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-300"
              aria-label="Próximo projeto"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Projects Display */}
        <div ref={projectsRef} className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Main featured project */}
          <div className="relative aspect-[4/3] bg-secondary rounded-sm overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-br from-dark-brown-light to-background flex items-center justify-center">
              <div className="text-center p-8">
                <span className="text-8xl font-serif font-bold text-gold-gradient opacity-30">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Project info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <p className="text-primary text-sm font-medium tracking-wide uppercase mb-2">
                {projects[activeIndex].category}
              </p>
              <h3 className="text-2xl font-serif font-bold mb-2">
                {projects[activeIndex].title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {projects[activeIndex].description}
              </p>
            </div>

            {/* Corner icon */}
            <div className="absolute top-6 right-6 w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowUpRight className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* Project details */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-primary text-sm font-medium tracking-wide uppercase mb-3">
                {projects[activeIndex].category}
              </p>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                {projects[activeIndex].title}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {projects[activeIndex].description}
              </p>
            </div>

            {/* Project specs */}
            <div className="grid grid-cols-2 gap-6 py-8 border-y border-border">
              <div>
                <span className="text-sm text-muted-foreground tracking-wide uppercase block mb-1">
                  Área Construída
                </span>
                <span className="text-2xl font-serif font-bold text-gold-gradient">
                  {projects[activeIndex].area}
                </span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground tracking-wide uppercase block mb-1">
                  Ano
                </span>
                <span className="text-2xl font-serif font-bold text-gold-gradient">
                  {projects[activeIndex].year}
                </span>
              </div>
            </div>

            {/* Progress indicators */}
            <div className="flex items-center gap-3 mt-8">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-12 bg-primary"
                      : "w-6 bg-border hover:bg-primary/50"
                  }`}
                  aria-label={`Ir para projeto ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
