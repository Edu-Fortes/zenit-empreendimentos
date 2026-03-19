"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { useParams, notFound } from "next/navigation"
import gsap from "gsap"
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Share2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getBlogPost, getRecentPosts, type BlogPost } from "@/lib/blog-data"

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const post = getBlogPost(slug)
  
  const articleRef = useRef<HTMLElement>(null)
  const sidebarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!post) return
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        articleRef.current?.querySelectorAll(".animate-item") || [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }
      )

      gsap.fromTo(
        sidebarRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.3, ease: "power3.out" }
      )
    })

    return () => ctx.revert()
  }, [post])

  if (!post) {
    notFound()
  }

  const recentPosts = getRecentPosts(3).filter((p) => p.id !== post.id)

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Voltar para Blog
            </Link>

            <div className="max-w-3xl">
              {/* Category */}
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium tracking-wide uppercase rounded-sm mb-6">
                {post.category}
              </span>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance leading-tight">
                {post.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <User size={16} />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {post.readTime} de leitura
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">
              {/* Article */}
              <article ref={articleRef} className="max-w-3xl">
                {/* Featured image placeholder */}
                <div className="animate-item aspect-[16/9] bg-secondary rounded-sm overflow-hidden mb-10">
                  <div className="w-full h-full bg-gradient-to-br from-dark-brown-light to-background flex items-center justify-center">
                    <span className="text-8xl font-serif font-bold text-gold-gradient opacity-20">
                      Z
                    </span>
                  </div>
                </div>

                {/* Excerpt */}
                <p className="animate-item text-xl text-foreground leading-relaxed mb-8 font-medium">
                  {post.excerpt}
                </p>

                {/* Content */}
                <div className="animate-item prose prose-invert prose-gold max-w-none">
                  <div
                    className="blog-content"
                    dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
                  />
                </div>

                {/* Share */}
                <div className="animate-item mt-12 pt-8 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Compartilhar este artigo
                    </span>
                    <button className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
                      <Share2 size={16} />
                      Compartilhar
                    </button>
                  </div>
                </div>

                {/* Author */}
                <div className="animate-item mt-8 p-6 bg-secondary/50 rounded-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-serif font-bold text-primary">Z</span>
                    </div>
                    <div>
                      <p className="font-medium">{post.author}</p>
                      <p className="text-sm text-muted-foreground">
                        Equipe especializada em execução de obras de alto padrão.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="animate-item mt-12 flex items-center justify-between">
                  <Link
                    href="/blog"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowLeft size={18} />
                    <span className="text-sm">Todos os artigos</span>
                  </Link>
                </div>
              </article>

              {/* Sidebar */}
              <aside ref={sidebarRef} className="space-y-8">
                {/* Recent posts */}
                <div className="bg-card border border-border rounded-sm p-6">
                  <h3 className="text-lg font-serif font-bold mb-6">
                    Artigos Recentes
                  </h3>
                  <div className="space-y-6">
                    {recentPosts.map((recentPost) => (
                      <Link
                        key={recentPost.id}
                        href={`/blog/${recentPost.id}`}
                        className="group block"
                      >
                        <span className="text-xs text-primary font-medium tracking-wide uppercase">
                          {recentPost.category}
                        </span>
                        <h4 className="font-medium mt-1 group-hover:text-primary transition-colors line-clamp-2">
                          {recentPost.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {recentPost.date}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-primary/10 border border-primary/20 rounded-sm p-6">
                  <h3 className="text-lg font-serif font-bold mb-3">
                    Tem um projeto?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Entre em contato e descubra como podemos ajudar.
                  </p>
                  <Link
                    href="/#contato"
                    className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:gap-3 transition-all"
                  >
                    Falar Conosco
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Categories */}
                <div className="bg-card border border-border rounded-sm p-6">
                  <h3 className="text-lg font-serif font-bold mb-6">
                    Categorias
                  </h3>
                  <div className="space-y-3">
                    {["Em Andamento", "Entrega", "Dicas", "Novidades"].map(
                      (cat) => (
                        <Link
                          key={cat}
                          href={`/blog?category=${cat}`}
                          className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <span>{cat}</span>
                          <ArrowRight size={14} />
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function formatContent(content: string): string {
  // Simple markdown-like formatting
  return content
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-serif font-bold mt-10 mb-4 text-foreground">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-serif font-bold mt-8 mb-3 text-foreground">$1</h3>')
    .replace(/^#### (.+)$/gm, '<h4 class="text-lg font-semibold mt-6 mb-2 text-foreground">$1</h4>')
    .replace(/^\- \*\*(.+)\*\* (.+)$/gm, '<li class="ml-4 mb-2 text-muted-foreground"><strong class="text-foreground">$1</strong> $2</li>')
    .replace(/^\- (.+)$/gm, '<li class="ml-4 mb-2 text-muted-foreground">$1</li>')
    .replace(/^\d+\. \*\*(.+)\*\*$/gm, '<li class="ml-4 mb-2 text-foreground font-medium">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 mb-2 text-muted-foreground">$1</li>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 py-2 my-6 italic text-muted-foreground">$1</blockquote>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground">$1</strong>')
    .replace(/\n\n/g, '</p><p class="text-muted-foreground leading-relaxed mb-4">')
    .replace(/^(?!<[h|l|b|p])(.+)$/gm, '<p class="text-muted-foreground leading-relaxed mb-4">$1</p>')
}
