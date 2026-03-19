"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Calendar, Clock } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const blogPosts = [
  {
    id: "obra-residencia-alphaville",
    title: "Início da Obra: Residência Alphaville",
    excerpt:
      "Acompanhe o início de mais um projeto exclusivo no Alphaville. Uma residência de 520m² com design contemporâneo.",
    date: "15 Mar 2024",
    readTime: "3 min",
    category: "Em Andamento",
  },
  {
    id: "acabamentos-alto-padrao",
    title: "A Importância dos Acabamentos de Alto Padrão",
    excerpt:
      "Descubra como a escolha dos materiais de acabamento impacta na durabilidade e valorização do seu imóvel.",
    date: "10 Mar 2024",
    readTime: "5 min",
    category: "Dicas",
  },
  {
    id: "entrega-casa-jardins",
    title: "Entrega Concluída: Casa Jardins",
    excerpt:
      "Celebramos a entrega de mais um projeto. Conheça os detalhes desta residência moderna nos Jardins.",
    date: "05 Mar 2024",
    readTime: "4 min",
    category: "Entrega",
  },
]

export function BlogPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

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
        cardsRef.current?.children || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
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
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-primary mb-4 block">
              Blog
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-balance">
              Acompanhe nossas{" "}
              <span className="text-gold-gradient">obras</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
          >
            Ver todos os artigos
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Blog Posts Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group block"
            >
              <article className="h-full bg-card border border-border rounded-sm overflow-hidden hover:border-primary/50 transition-all duration-500">
                {/* Image placeholder */}
                <div className="aspect-[16/10] bg-secondary relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-brown-light to-background flex items-center justify-center">
                    <span className="text-6xl font-serif font-bold text-gold-gradient opacity-20">
                      Z
                    </span>
                  </div>
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium tracking-wide uppercase rounded-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-serif font-bold mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read more */}
                  <div className="flex items-center gap-2 mt-4 text-primary text-sm font-medium">
                    <span>Ler mais</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
