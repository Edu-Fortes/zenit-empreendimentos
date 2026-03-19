"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowLeft, ArrowRight, Calendar, Clock, Search } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { blogPosts, type BlogPost } from "@/lib/blog-data"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const categories = ["Todos", "Em Andamento", "Entrega", "Dicas", "Novidades"]

export default function BlogPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("Todos")

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current?.querySelectorAll(".animate-item") || [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      )

      gsap.fromTo(
        gridRef.current?.children || [],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      activeCategory === "Todos" || post.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div ref={heroRef} className="max-w-3xl">
              <Link
                href="/"
                className="animate-item inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft size={16} />
                Voltar para Home
              </Link>

              <h1 className="animate-item text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-balance">
                Blog <span className="text-gold-gradient">Zenitt</span>
              </h1>

              <p className="animate-item text-lg text-muted-foreground leading-relaxed mb-10">
                Acompanhe nossas obras em andamento, dicas de construção e 
                novidades do setor. Transparência e conhecimento compartilhado.
              </p>

              {/* Search */}
              <div className="animate-item relative max-w-md">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="text"
                  placeholder="Buscar artigos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-secondary border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-y border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-2 py-4 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm font-medium tracking-wide whitespace-nowrap rounded-sm transition-colors ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  Nenhum artigo encontrado.
                </p>
              </div>
            ) : (
              <div
                ref={gridRef}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Tem um projeto em mente?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Entre em contato e descubra como podemos transformar seu projeto em realidade.
            </p>
            <Link
              href="/#contato"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wide uppercase rounded-sm hover:bg-primary/90 transition-all duration-300"
            >
              Solicitar Orçamento
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.id}`} className="group block">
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
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          {/* Read more */}
          <div className="flex items-center gap-2 mt-4 text-primary text-sm font-medium">
            <span>Ler mais</span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </div>
        </div>
      </article>
    </Link>
  )
}
