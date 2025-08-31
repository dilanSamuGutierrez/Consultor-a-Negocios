"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Lightbulb,
  Search,
  Filter,
  Tag,
} from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const postsRef = useScrollAnimation()
  const categoriesRef = useScrollAnimation()
  const featuredRef = useScrollAnimation()

  const blogPosts = [
    {
      id: 1,
      title: "10 Estrategias de Marketing Digital que Transformarán tu Negocio en 2024",
      excerpt:
        "Descubre las tendencias más efectivas del marketing digital y cómo implementarlas para maximizar tu ROI y alcanzar nuevos clientes.",
      content: "El marketing digital evoluciona constantemente, y 2024 trae consigo nuevas oportunidades...",
      author: "María González",
      authorRole: "CEO & Estratega Digital",
      publishDate: "2024-01-15",
      readTime: "8 min",
      category: "Marketing Digital",
      tags: ["SEO", "Social Media", "ROI", "Tendencias"],
      image: "/blog-marketing-digital-strategies-2024.png",
      featured: true,
    },
    {
      id: 2,
      title: "Cómo Optimizar los Procesos de tu Empresa para Aumentar la Productividad",
      excerpt:
        "Una guía completa sobre metodologías lean, automatización y mejores prácticas para streamlinar las operaciones empresariales.",
      content: "La optimización de procesos es fundamental para el crecimiento sostenible...",
      author: "David López",
      authorRole: "Director de Operaciones",
      publishDate: "2024-01-10",
      readTime: "12 min",
      category: "Optimización",
      tags: ["Lean", "Automatización", "Productividad", "Procesos"],
      image: "/blog-process-optimization-guide.png",
      featured: true,
    },
    {
      id: 3,
      title: "Análisis de Mercado: Herramientas y Técnicas para Tomar Decisiones Estratégicas",
      excerpt:
        "Aprende a utilizar datos de mercado para identificar oportunidades, evaluar la competencia y desarrollar estrategias ganadoras.",
      content: "El análisis de mercado es la base de toda estrategia empresarial exitosa...",
      author: "Ana Martín",
      authorRole: "Consultora Senior",
      publishDate: "2024-01-05",
      readTime: "10 min",
      category: "Análisis",
      tags: ["Investigación", "Competencia", "Datos", "Estrategia"],
      image: "/blog-market-analysis-tools.png",
      featured: false,
    },
    {
      id: 4,
      title: "El Futuro de la Consultoría Empresarial: Tendencias y Predicciones",
      excerpt:
        "Exploramos cómo la inteligencia artificial, la sostenibilidad y los nuevos modelos de trabajo están redefiniendo la consultoría.",
      content: "La consultoría empresarial está experimentando una transformación sin precedentes...",
      author: "Carlos Ruiz",
      authorRole: "Director de Marketing",
      publishDate: "2023-12-28",
      readTime: "15 min",
      category: "Tendencias",
      tags: ["IA", "Sostenibilidad", "Futuro", "Consultoría"],
      image: "/blog-future-business-consulting.png",
      featured: false,
    },
    {
      id: 5,
      title: "Casos de Éxito: Cómo una Startup Tecnológica Triplicó sus Ingresos",
      excerpt:
        "Un análisis detallado de la transformación de TechStart Solutions y las estrategias que llevaron a su éxito exponencial.",
      content: "TechStart Solutions llegó a nosotros con un desafío común pero complejo...",
      author: "María González",
      authorRole: "CEO & Estratega Digital",
      publishDate: "2023-12-20",
      readTime: "6 min",
      category: "Casos de Éxito",
      tags: ["Startup", "Crecimiento", "Tecnología", "ROI"],
      image: "/blog-techstart-success-story.png",
      featured: false,
    },
    {
      id: 6,
      title: "Guía Completa para la Transformación Digital de tu Empresa",
      excerpt:
        "Paso a paso para modernizar tu negocio, desde la evaluación inicial hasta la implementación de nuevas tecnologías.",
      content: "La transformación digital no es solo adoptar nuevas tecnologías...",
      author: "David López",
      authorRole: "Director de Operaciones",
      publishDate: "2023-12-15",
      readTime: "18 min",
      category: "Transformación Digital",
      tags: ["Digital", "Tecnología", "Modernización", "Implementación"],
      image: "/blog-digital-transformation-guide.png",
      featured: false,
    },
    {
      id: 7,
      title: "ROI en Marketing: Cómo Medir y Maximizar el Retorno de tu Inversión",
      excerpt:
        "Métricas clave, herramientas de medición y estrategias para optimizar el rendimiento de tus campañas de marketing.",
      content: "Medir el ROI en marketing es fundamental para justificar inversiones...",
      author: "Carlos Ruiz",
      authorRole: "Director de Marketing",
      publishDate: "2023-12-10",
      readTime: "11 min",
      category: "Marketing Digital",
      tags: ["ROI", "Métricas", "Analytics", "Optimización"],
      image: "/blog-marketing-roi-measurement.png",
      featured: false,
    },
    {
      id: 8,
      title: "Liderazgo en Tiempos de Cambio: Estrategias para Gestionar la Incertidumbre",
      excerpt:
        "Herramientas y técnicas de liderazgo para navegar períodos de transformación y mantener a tu equipo motivado.",
      content: "El liderazgo efectivo durante períodos de cambio requiere habilidades específicas...",
      author: "Ana Martín",
      authorRole: "Consultora Senior",
      publishDate: "2023-12-05",
      readTime: "9 min",
      category: "Liderazgo",
      tags: ["Liderazgo", "Cambio", "Gestión", "Equipos"],
      image: "/blog-leadership-change-management.png",
      featured: false,
    },
  ]

  const categories = [
    { name: "Marketing Digital", count: 12, icon: Target, color: "text-primary" },
    { name: "Optimización", count: 8, icon: TrendingUp, color: "text-secondary" },
    { name: "Análisis", count: 6, icon: BarChart3, color: "text-accent" },
    { name: "Tendencias", count: 10, icon: Lightbulb, color: "text-primary" },
    { name: "Casos de Éxito", count: 15, icon: Users, color: "text-secondary" },
    { name: "Liderazgo", count: 7, icon: User, color: "text-accent" },
  ]

  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="space-y-0">
      <HeroSection
        title="Recursos y conocimiento para hacer crecer tu negocio"
        subtitle="Blog & Recursos"
        description="Descubre insights, estrategias y tendencias del mundo empresarial. Contenido experto para impulsar tu crecimiento y mantenerte a la vanguardia."
        variant="default"
        icon="/strategic-consulting-business-meeting.png"
        stats={[
          { label: "Artículos publicados", value: "150+" },
          { label: "Lectores mensuales", value: "25K+" },
          { label: "Recursos descargables", value: "50+" },
        ]}
        ctaText="Explorar Contenido"
        ctaHref="#blog-content"
      />

      {/* Search and Filter Section */}
      <section className="py-8 lg:py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar artículos, guías, casos de éxito..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="text-sm lg:text-base bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
              <Button variant="outline" size="sm" className="text-sm lg:text-base bg-transparent">
                <Tag className="w-4 h-4 mr-2" />
                Categorías
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section
        id="blog-content"
        ref={featuredRef.ref}
        className={`py-16 lg:py-24 ${featuredRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Artículos Destacados
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Lo más <span className="gradient-text">relevante</span> esta semana
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16 lg:mb-24">
            {featuredPosts.map((post, index) => (
              <Card
                key={post.id}
                className="hover-lift group cursor-pointer border-0 shadow-lg overflow-hidden bg-background/80 backdrop-blur-sm"
              >
                <div className="relative h-48 lg:h-64 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      Destacado
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30 mb-2">
                      {post.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{post.excerpt}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 lg:w-10 lg:h-10 hero-gradient rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-sm lg:text-base">{post.author}</div>
                        <div className="text-muted-foreground text-xs lg:text-sm">{post.authorRole}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-xs lg:text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.publishDate).toLocaleDateString("es-ES")}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Leer Artículo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section
        ref={categoriesRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${categoriesRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Explora por Categorías
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Encuentra contenido <span className="gradient-text">especializado</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {categories.map((category, index) => (
              <Card
                key={index}
                className="hover-lift text-center bg-background/80 backdrop-blur-sm border-0 shadow-lg group cursor-pointer"
              >
                <CardContent className="p-4 lg:p-6 space-y-3 lg:space-y-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto hero-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:animate-pulse-glow transition-all duration-300">
                    <category.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm lg:text-base group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <div className="text-xl lg:text-2xl font-bold gradient-text">{category.count}</div>
                  <div className="text-xs lg:text-sm text-muted-foreground">artículos</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts Grid */}
      <section
        ref={postsRef.ref}
        className={`py-16 lg:py-24 ${postsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Todos los <span className="gradient-text">artículos</span>
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Explora nuestra biblioteca completa de recursos empresariales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {regularPosts.map((post, index) => (
              <Card
                key={post.id}
                className="hover-lift group cursor-pointer border-0 shadow-lg overflow-hidden bg-background/80 backdrop-blur-sm"
              >
                <div className="relative h-40 lg:h-48 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="outline" className="bg-white/20 text-white border-white/30 text-xs">
                      {post.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4 lg:p-6 space-y-3 lg:space-y-4">
                  <h3 className="text-lg lg:text-xl font-semibold text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 lg:w-8 lg:h-8 hero-gradient rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                      </div>
                      <div className="text-xs lg:text-sm">
                        <div className="font-medium text-foreground">{post.author}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <Button
                      variant="ghost"
                      className="w-full justify-between group-hover:bg-primary/10 group-hover:text-primary transition-colors text-sm"
                    >
                      Leer más
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 lg:mt-16">
            <Button
              size="lg"
              variant="outline"
              className="hover-glow bg-transparent text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4"
            >
              Cargar Más Artículos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 lg:py-24 hero-gradient-vertical text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            No te pierdas nuestros últimos insights
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            Suscríbete a nuestro newsletter y recibe contenido exclusivo, guías descargables y las últimas tendencias
            empresariales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto pt-4">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground bg-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button
              size="lg"
              variant="secondary"
              className="hover-lift text-base lg:text-lg px-6 py-3 bg-white text-primary hover:bg-white/90 whitespace-nowrap"
            >
              Suscribirse
            </Button>
          </div>
          <p className="text-sm text-white/70">Más de 10,000 profesionales ya reciben nuestro contenido semanal</p>
        </div>
      </section>
    </div>
  )
}
