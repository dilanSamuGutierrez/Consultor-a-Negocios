"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Target,
  CheckCircle,
  ArrowRight,
  Search,
  Share2,
  Mail,
  BarChart3,
  Clock,
  Euro,
  Star,
  Quote,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

export default function MarketingDigitalPage() {
  const heroRef = useScrollAnimation()
  const servicesRef = useScrollAnimation()
  const processRef = useScrollAnimation()
  const resultsRef = useScrollAnimation()

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section
        ref={heroRef.ref}
        className={`relative bg-gradient-to-br from-background via-muted/30 to-background py-20 lg:py-32 ${
          heroRef.isVisible ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Link
                  href="/servicios"
                  className="inline-flex items-center text-primary hover:text-secondary transition-colors"
                >
                  <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                  Volver a Servicios
                </Link>
                <Badge variant="secondary" className="hover-glow">
                  Marketing Digital
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  Impulsa tu <span className="text-primary">presencia</span> digital
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                  Campañas digitales efectivas que generan resultados medibles y aumentan tu visibilidad online. Conecta
                  con tu audiencia y convierte visitantes en clientes.
                </p>
              </div>

              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Euro className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Desde €1,800</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold">3-6 meses</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="hover-lift text-lg px-8">
                  Solicitar Auditoría Gratuita
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="hover-glow text-lg px-8 bg-transparent">
                  Ver Portfolio
                </Button>
              </div>
            </div>

            <div className="relative">
              <img
                src="/digital-marketing-campaign-analytics.png"
                alt="Marketing digital - análisis de campañas"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
              <div className="absolute -top-4 -right-4 w-full h-full bg-secondary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section
        ref={servicesRef.ref}
        className={`py-20 ${servicesRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="hover-glow">
              Servicios Incluidos
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Todo lo que necesitas para <span className="text-primary">triunfar</span> online
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Search,
                title: "SEO/SEM",
                description: "Optimización para buscadores y campañas de Google Ads",
                features: ["Keyword research", "SEO técnico", "Google Ads", "Reporting mensual"],
              },
              {
                icon: Share2,
                title: "Social Media",
                description: "Gestión integral de redes sociales y community management",
                features: [
                  "Estrategia de contenido",
                  "Community management",
                  "Publicidad social",
                  "Influencer marketing",
                ],
              },
              {
                icon: Mail,
                title: "Email Marketing",
                description: "Campañas automatizadas que nutren y convierten leads",
                features: ["Automatizaciones", "Segmentación", "A/B testing", "Análisis de performance"],
              },
              {
                icon: BarChart3,
                title: "Analytics",
                description: "Medición y análisis detallado de todas las campañas",
                features: [
                  "Google Analytics",
                  "Dashboards personalizados",
                  "Reportes mensuales",
                  "Optimización continua",
                ],
              },
            ].map((service, index) => (
              <Card key={index} className="hover-lift group">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-3 h-3 text-primary flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section
        ref={processRef.ref}
        className={`py-20 bg-muted/50 ${processRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="hover-glow">
              Proceso de Trabajo
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              De la estrategia a los <span className="text-primary">resultados</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-border hidden lg:block"></div>

            <div className="space-y-12">
              {[
                {
                  month: "Mes 1",
                  title: "Auditoría y Estrategia",
                  description: "Análisis completo de tu presencia digital actual y definición de estrategia",
                  deliverables: [
                    "Auditoría SEO",
                    "Análisis de competencia",
                    "Estrategia digital",
                    "Plan de contenidos",
                  ],
                  side: "left",
                },
                {
                  month: "Mes 2-3",
                  title: "Implementación",
                  description: "Puesta en marcha de todas las campañas y optimizaciones técnicas",
                  deliverables: [
                    "Campañas Google Ads",
                    "Optimización SEO",
                    "Contenido social media",
                    "Email campaigns",
                  ],
                  side: "right",
                },
                {
                  month: "Mes 4-5",
                  title: "Optimización",
                  description: "Análisis de resultados y optimización continua de todas las campañas",
                  deliverables: [
                    "A/B testing",
                    "Optimización de conversiones",
                    "Ajuste de campañas",
                    "Nuevas estrategias",
                  ],
                  side: "left",
                },
                {
                  month: "Mes 6+",
                  title: "Escalado",
                  description: "Escalado de las estrategias exitosas y expansión a nuevos canales",
                  deliverables: [
                    "Escalado de campañas",
                    "Nuevos canales",
                    "Automatizaciones avanzadas",
                    "Reporting avanzado",
                  ],
                  side: "right",
                },
              ].map((phase, index) => (
                <div key={index} className={`flex items-center ${phase.side === "right" ? "lg:flex-row-reverse" : ""}`}>
                  <div className={`w-full lg:w-1/2 ${phase.side === "right" ? "lg:pl-12" : "lg:pr-12"}`}>
                    <Card className="hover-lift">
                      <CardContent className="p-6 space-y-4">
                        <Badge variant="secondary" className="text-xs">
                          {phase.month}
                        </Badge>
                        <h3 className="text-xl font-semibold text-foreground">{phase.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{phase.description}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {phase.deliverables.map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="w-3 h-3 text-primary flex-shrink-0" />
                              <span className="text-xs text-muted-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden lg:block w-4 h-4 bg-primary rounded-full border-4 border-background absolute left-1/2 transform -translate-x-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section ref={resultsRef.ref} className={`py-20 ${resultsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="hover-glow">
                  Resultados Comprobados
                </Badge>
                <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
                  Números que <span className="text-primary">hablan</span> por sí solos
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { metric: "300%", label: "Aumento en tráfico web", icon: TrendingUp },
                  { metric: "250%", label: "Mejora en conversiones", icon: Target },
                  { metric: "180%", label: "Crecimiento en leads", icon: Mail },
                  { metric: "400%", label: "ROI promedio", icon: BarChart3 },
                ].map((stat, index) => (
                  <Card key={index} className="hover-lift text-center">
                    <CardContent className="p-6 space-y-2">
                      <stat.icon className="w-8 h-8 text-primary mx-auto" />
                      <div className="text-3xl font-bold text-primary">{stat.metric}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="hover-lift">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-muted-foreground" />
                  <p className="text-muted-foreground leading-relaxed">
                    "En 4 meses triplicamos nuestro tráfico web y duplicamos las conversiones. Su estrategia de
                    marketing digital es simplemente excepcional. El ROI ha superado todas nuestras expectativas."
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground">Laura Fernández</div>
                    <div className="text-sm text-muted-foreground">Directora Marketing, EcoTech Solutions</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground hover-lift">
                <CardContent className="p-6 text-center space-y-4">
                  <h3 className="text-xl font-bold">Auditoría Digital Gratuita</h3>
                  <p className="text-primary-foreground/90">
                    Descubre las oportunidades de mejora en tu presencia digital
                  </p>
                  <Button variant="secondary" className="w-full hover-glow">
                    Solicitar Auditoría
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">¿Listo para dominar el mundo digital?</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Comienza con una auditoría gratuita y descubre cómo podemos multiplicar tu presencia online
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="hover-lift text-lg px-8">
              Auditoría Gratuita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-glow text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Ver Casos de Éxito
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
