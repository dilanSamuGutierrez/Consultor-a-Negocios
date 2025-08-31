"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Star,
  Quote,
  Calendar,
  Award,
  CheckCircle,
  ExternalLink,
  Building,
  Globe,
  Zap,
} from "lucide-react"

export default function CasosExitoPage() {
  const casesRef = useScrollAnimation()
  const statsRef = useScrollAnimation()
  const testimonialsRef = useScrollAnimation()
  const industriesRef = useScrollAnimation()

  const successCases = [
    {
      id: 1,
      company: "TechStart Solutions",
      industry: "Tecnología",
      challenge: "Startup tecnológica necesitaba escalar rápidamente y establecer su presencia en el mercado",
      solution: "Estrategia de go-to-market, optimización de procesos y campañas de marketing digital",
      results: [
        "200% aumento en ventas en 6 meses",
        "Expansión a 3 nuevos mercados",
        "Reducción de 40% en costos operativos",
        "50+ nuevos clientes adquiridos",
      ],
      testimonial:
        "BusinessConsult transformó completamente nuestra estrategia. Su enfoque integral nos permitió crecer de manera sostenible.",
      clientName: "María González",
      clientRole: "CEO",
      image: "/case-study-techstart-solutions.png",
      duration: "6 meses",
      investment: "€15,000",
      roi: "400%",
    },
    {
      id: 2,
      company: "Innovate Corp",
      industry: "Manufactura",
      challenge: "Empresa tradicional necesitaba modernizar sus procesos y expandirse internacionalmente",
      solution: "Transformación digital, análisis de mercados internacionales y estrategia de expansión",
      results: [
        "Expansión exitosa a 5 países",
        "30% mejora en eficiencia operativa",
        "€2M en nuevos ingresos anuales",
        "Digitalización completa de procesos",
      ],
      testimonial:
        "Su conocimiento del mercado internacional fue clave para nuestro éxito. Superaron todas nuestras expectativas.",
      clientName: "Carlos Ruiz",
      clientRole: "Director General",
      image: "/case-study-innovate-corp.png",
      duration: "12 meses",
      investment: "€25,000",
      roi: "320%",
    },
    {
      id: 3,
      company: "GrowthLab",
      industry: "E-commerce",
      challenge: "Plataforma de e-commerce con problemas de conversión y retención de clientes",
      solution: "Optimización de UX/UI, estrategia de marketing digital y análisis de datos avanzado",
      results: [
        "150% aumento en conversiones",
        "60% mejora en retención de clientes",
        "€500K en ingresos adicionales",
        "Reducción de 25% en costo de adquisición",
      ],
      testimonial: "Su enfoque basado en datos revolucionó nuestra plataforma. Los resultados hablan por sí solos.",
      clientName: "Ana Martín",
      clientRole: "Fundadora",
      image: "/case-study-growthlab.png",
      duration: "8 meses",
      investment: "€18,000",
      roi: "380%",
    },
    {
      id: 4,
      company: "EcoSolutions",
      industry: "Sostenibilidad",
      challenge: "Startup de tecnología verde necesitaba posicionamiento y captación de inversores",
      solution: "Estrategia de marca, pitch deck profesional y networking con inversores",
      results: [
        "€1.5M en ronda de inversión",
        "Alianzas con 10 empresas clave",
        "Reconocimiento como Startup del Año",
        "Equipo expandido de 5 a 25 personas",
      ],
      testimonial:
        "Nos ayudaron a comunicar nuestra visión de manera efectiva. Sin ellos, no habríamos conseguido la inversión.",
      clientName: "David López",
      clientRole: "CTO",
      image: "/case-study-ecosolutions.png",
      duration: "4 meses",
      investment: "€12,000",
      roi: "500%",
    },
    {
      id: 5,
      company: "RetailMax",
      industry: "Retail",
      challenge: "Cadena de retail tradicional necesitaba adaptarse al comercio digital",
      solution: "Estrategia omnicanal, implementación de e-commerce y formación del equipo",
      results: [
        "Canal online generando 40% de ventas",
        "Integración perfecta online-offline",
        "25% aumento en ventas totales",
        "Mejora en experiencia del cliente",
      ],
      testimonial:
        "La transición digital fue perfecta gracias a su metodología. Ahora somos líderes en nuestro sector.",
      clientName: "Laura Fernández",
      clientRole: "Directora Comercial",
      image: "/case-study-retailmax.png",
      duration: "10 meses",
      investment: "€22,000",
      roi: "290%",
    },
    {
      id: 6,
      company: "HealthTech Pro",
      industry: "Salud",
      challenge: "Empresa de tecnología médica necesitaba cumplir regulaciones y escalar",
      solution: "Consultoría regulatoria, optimización de procesos y estrategia de crecimiento",
      results: [
        "Certificaciones ISO obtenidas",
        "Aprobación regulatoria en 3 países",
        "80% reducción en tiempo de procesos",
        "Expansión a mercado europeo",
      ],
      testimonial: "Su expertise en regulaciones nos ahorró años de trabajo. Profesionales excepcionales.",
      clientName: "Roberto Sánchez",
      clientRole: "CEO",
      image: "/case-study-healthtech-pro.png",
      duration: "14 meses",
      investment: "€30,000",
      roi: "350%",
    },
  ]

  const industries = [
    { name: "Tecnología", cases: 15, icon: Zap },
    { name: "E-commerce", cases: 12, icon: Globe },
    { name: "Manufactura", cases: 8, icon: Building },
    { name: "Salud", cases: 6, icon: Target },
    { name: "Retail", cases: 10, icon: Users },
    { name: "Servicios", cases: 9, icon: BarChart3 },
  ]

  return (
    <div className="space-y-0">
      <HeroSection
        title="Casos de éxito que inspiran"
        subtitle="Resultados Comprobados"
        description="Descubre cómo hemos transformado más de 500 empresas con estrategias personalizadas y resultados medibles. Cada historia es un testimonio de nuestro compromiso con tu éxito."
        variant="default"
        icon="process-optimization-workflow.png"
        stats={[
          { label: "Casos de éxito", value: "500+" },
          { label: "ROI promedio", value: "350%" },
          { label: "Satisfacción", value: "98%" },
        ]}
        ctaText="Ver Todos los Casos"
        ctaHref="#cases"
      />

      {/* Success Cases Grid */}
      <section
        id="cases"
        ref={casesRef.ref}
        className={`py-16 lg:py-24 ${casesRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Casos Destacados
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Historias de <span className="gradient-text">transformación</span>
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Cada empresa es única, pero todas comparten algo en común: resultados extraordinarios
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {successCases.map((case_, index) => (
              <Card
                key={case_.id}
                className="hover-lift group cursor-pointer border-0 shadow-lg overflow-hidden bg-background/80 backdrop-blur-sm"
              >
                <div className="relative h-48 lg:h-56 overflow-hidden">
                  <img
                    src={case_.image || "/placeholder.svg"}
                    alt={`Caso de éxito ${case_.company}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold">{case_.company}</h3>
                        <p className="text-white/80 text-sm lg:text-base">{case_.industry}</p>
                      </div>
                      <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                        ROI {case_.roi}
                      </Badge>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground text-base lg:text-lg">El Desafío</h4>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{case_.challenge}</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground text-base lg:text-lg">Nuestra Solución</h4>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{case_.solution}</p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground text-base lg:text-lg">Resultados Clave</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {case_.results.map((result, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 lg:w-5 lg:h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground text-xs lg:text-sm leading-tight">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-muted-foreground" />
                    <blockquote className="text-muted-foreground text-sm lg:text-base italic leading-relaxed">
                      "{case_.testimonial}"
                    </blockquote>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <div className="font-semibold text-foreground text-sm lg:text-base">{case_.clientName}</div>
                        <div className="text-muted-foreground text-xs lg:text-sm">
                          {case_.clientRole}, {case_.company}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-xs lg:text-sm text-muted-foreground">
                        <span>{case_.duration}</span>
                        <span>•</span>
                        <span>{case_.investment}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={statsRef.ref}
        className={`py-16 lg:py-24 hero-gradient text-white ${statsRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Números que hablan por sí solos</h2>
            <p className="text-lg lg:text-xl text-white/90 max-w-3xl mx-auto text-pretty">
              Más de una década transformando empresas con resultados medibles
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-center">
            {[
              { number: "500+", label: "Empresas Transformadas", icon: Building },
              { number: "€50M+", label: "Ingresos Generados", icon: TrendingUp },
              { number: "350%", label: "ROI Promedio", icon: BarChart3 },
              { number: "98%", label: "Tasa de Satisfacción", icon: Star },
            ].map((stat, index) => (
              <div key={index} className="space-y-3 lg:space-y-4 hover-lift">
                <div className="w-12 h-12 lg:w-16 lg:h-16 mx-auto bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <stat.icon className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <div className="text-2xl lg:text-4xl xl:text-5xl font-bold">{stat.number}</div>
                <div className="text-white/80 text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section
        ref={industriesRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${industriesRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Sectores de Experiencia
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Experiencia en múltiples <span className="gradient-text">industrias</span>
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Nuestro conocimiento sectorial nos permite ofrecer soluciones específicas y efectivas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {industries.map((industry, index) => (
              <Card key={index} className="hover-lift text-center bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-4 lg:p-6 space-y-3 lg:space-y-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto hero-gradient rounded-xl flex items-center justify-center shadow-lg">
                    <industry.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm lg:text-base">{industry.name}</h3>
                  <div className="text-2xl lg:text-3xl font-bold gradient-text">{industry.cases}</div>
                  <div className="text-xs lg:text-sm text-muted-foreground">casos exitosos</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section
        ref={testimonialsRef.ref}
        className={`py-16 lg:py-24 ${testimonialsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Lo que dicen nuestros clientes
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Testimonios que <span className="gradient-text">inspiran</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {successCases.slice(0, 3).map((case_, index) => (
              <Card key={index} className="hover-lift bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 lg:w-5 lg:h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-muted-foreground" />
                  <blockquote className="text-muted-foreground leading-relaxed text-sm lg:text-base italic">
                    "{case_.testimonial}"
                  </blockquote>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground text-base lg:text-lg">{case_.clientName}</div>
                    <div className="text-sm lg:text-base text-muted-foreground">
                      {case_.clientRole}, {case_.company}
                    </div>
                    <div className="text-xs lg:text-sm text-primary mt-1">{case_.industry}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 hero-gradient-alt text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            ¿Listo para ser nuestro próximo caso de éxito?
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            Únete a más de 500 empresas que han transformado su negocio con nuestra ayuda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              variant="secondary"
              className="hover-lift text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 bg-white text-primary hover:bg-white/90"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Consulta Gratuita
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-glow text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Descargar Casos Completos
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
