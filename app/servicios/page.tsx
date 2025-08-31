"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  TrendingUp,
  Target,
  BarChart3,
  Users,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Zap,
  Shield,
  Award,
  Settings,
} from "lucide-react"
import Link from "next/link"

export default function ServiciosPage() {
  const servicesRef = useScrollAnimation()
  const processRef = useScrollAnimation()
  const benefitsRef = useScrollAnimation()

  const services = [
    {
      slug: "consultoria-estrategica",
      icon: TrendingUp,
      title: "Consultoría Estratégica",
      description:
        "Desarrollamos estrategias personalizadas para optimizar tu modelo de negocio y acelerar el crecimiento",
      features: ["Análisis FODA", "Planificación estratégica", "Roadmap de crecimiento", "KPIs y métricas"],
      price: "Desde €2,500",
      duration: "4-8 semanas",
      image: "/strategic-consulting-business-meeting.png",
    },
    {
      slug: "marketing-digital",
      icon: Target,
      title: "Marketing Digital",
      description: "Campañas digitales efectivas que generan resultados medibles y aumentan tu presencia online",
      features: ["SEO/SEM", "Social Media", "Email Marketing", "Analytics y reporting"],
      price: "Desde €1,800",
      duration: "3-6 meses",
      image: "/digital-marketing-campaign-analytics.png",
    },
    {
      slug: "analisis-mercado",
      icon: BarChart3,
      title: "Análisis de Mercado",
      description: "Insights profundos sobre tu mercado, competencia y oportunidades de crecimiento",
      features: ["Investigación de mercado", "Análisis competitivo", "Segmentación", "Tendencias del sector"],
      price: "Desde €1,200",
      duration: "2-4 semanas",
      image: "/market-analysis-data-visualization.png",
    },
    {
      slug: "optimizacion-procesos",
      icon: Users,
      title: "Optimización de Procesos",
      description: "Mejoramos la eficiencia operativa de tu organización para maximizar la productividad",
      features: ["Mapeo de procesos", "Automatización", "Lean methodology", "Capacitación del equipo"],
      price: "Desde €2,000",
      duration: "6-12 semanas",
      image: "/process-optimization-workflow.png",
    },
  ]

  return (
    <div className="space-y-0">
      <HeroSection
        title="Soluciones integrales para tu crecimiento"
        subtitle="Nuestros Servicios"
        description="Ofrecemos servicios especializados de consultoría de negocios y marketing digital diseñados para impulsar tu empresa hacia el siguiente nivel de éxito."
        variant="vertical"
        icon={<Settings className="w-8 h-8 lg:w-10 lg:h-10 text-white" />}
        ctaText="Consulta Gratuita"
        ctaHref="/contacto"
      />

      <section
        ref={servicesRef.ref}
        className={`py-16 lg:py-24 ${servicesRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <Card
                key={service.slug}
                className="hover-lift group cursor-pointer border-0 shadow-lg overflow-hidden bg-background/80 backdrop-blur-sm"
              >
                <div className="relative h-48 lg:h-56 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 hero-gradient rounded-xl flex items-center justify-center shadow-lg">
                      <service.icon className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <CardTitle className="text-xl lg:text-2xl group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="text-primary border-primary text-sm lg:text-base px-3 py-1 w-fit"
                    >
                      {service.price}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">{service.description}</p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm lg:text-base text-foreground">Incluye:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-sm lg:text-base">
                          <CheckCircle className="w-4 h-4 lg:w-5 lg:h-5 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t">
                    <span className="text-sm lg:text-base text-muted-foreground">Duración: {service.duration}</span>
                    <Link href={`/servicios/${service.slug}`}>
                      <Button
                        variant="ghost"
                        className="group-hover:bg-primary group-hover:text-primary-foreground text-sm lg:text-base px-4 py-2"
                      >
                        Ver Detalles
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={processRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${processRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Nuestro Proceso
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Cómo trabajamos <span className="gradient-text">contigo</span>
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Un proceso estructurado y probado que garantiza resultados excepcionales
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                step: "01",
                title: "Análisis Inicial",
                description: "Evaluamos tu situación actual y definimos objetivos claros",
                icon: BarChart3,
              },
              {
                step: "02",
                title: "Estrategia",
                description: "Desarrollamos un plan personalizado para tu negocio",
                icon: Lightbulb,
              },
              {
                step: "03",
                title: "Implementación",
                description: "Ejecutamos las soluciones con seguimiento continuo",
                icon: Zap,
              },
              {
                step: "04",
                title: "Optimización",
                description: "Medimos resultados y optimizamos para máximo impacto",
                icon: TrendingUp,
              },
            ].map((process, index) => (
              <div key={index} className="text-center space-y-4 lg:space-y-6 hover-lift">
                <div className="relative">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto hero-gradient rounded-full flex items-center justify-center text-white font-bold text-lg lg:text-xl shadow-lg">
                    {process.step}
                  </div>
                  <div className="absolute -top-2 -right-2 lg:-top-3 lg:-right-3 w-8 h-8 lg:w-10 lg:h-10 bg-accent rounded-full flex items-center justify-center shadow-lg">
                    <process.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl lg:text-2xl font-semibold text-foreground">{process.title}</h3>
                <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={benefitsRef.ref}
        className={`py-16 lg:py-24 ${benefitsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div className="space-y-4 lg:space-y-6">
                <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
                  ¿Por qué elegirnos?
                </Badge>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
                  Beneficios que <span className="gradient-text">marcan</span> la diferencia
                </h2>
                <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground leading-relaxed text-pretty">
                  Más que consultores, somos tus socios estratégicos en el crecimiento
                </p>
              </div>

              <div className="space-y-4 lg:space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Experiencia Comprobada",
                    description: "Más de 10 años transformando negocios con resultados medibles",
                  },
                  {
                    icon: Award,
                    title: "Metodología Propia",
                    description: "Procesos únicos desarrollados y refinados con cientos de clientes",
                  },
                  {
                    icon: Users,
                    title: "Equipo Multidisciplinar",
                    description: "Especialistas en diferentes áreas trabajando en tu proyecto",
                  },
                  {
                    icon: TrendingUp,
                    title: "ROI Garantizado",
                    description: "Comprometidos con generar un retorno superior a tu inversión",
                  },
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 hover-lift p-4 lg:p-6 rounded-xl hover:bg-muted/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 lg:w-16 lg:h-16 hero-gradient rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <benefit.icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                    </div>
                    <div className="space-y-1 lg:space-y-2">
                      <h3 className="font-semibold text-base lg:text-lg text-foreground">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <img
                src="/business-team-strategy-meeting.png"
                alt="Equipo de consultores trabajando en estrategia"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
              <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 w-full h-full bg-secondary/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 hero-gradient-alt text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            ¿Listo para impulsar tu negocio?
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            Agenda una consulta gratuita y descubre cómo nuestros servicios pueden transformar tu empresa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              variant="secondary"
              className="hover-lift text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 bg-white text-primary hover:bg-white/90"
            >
              Consulta Gratuita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-glow text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Ver Casos de Éxito
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
