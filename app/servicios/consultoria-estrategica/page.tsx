"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TrendingUp, CheckCircle, ArrowRight, Target, BarChart3, Users, Clock, Euro, Star, Quote } from "lucide-react"
import Link from "next/link"

export default function ConsultoriaEstrategicaPage() {
  const heroRef = useScrollAnimation()
  const detailsRef = useScrollAnimation()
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
                  Consultoría Estratégica
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  Transforma tu <span className="text-primary">visión</span> en{" "}
                  <span className="text-secondary">estrategia</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                  Desarrollamos estrategias personalizadas que optimizan tu modelo de negocio y aceleran el crecimiento
                  sostenible de tu empresa.
                </p>
              </div>

              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Euro className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Desde €2,500</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold">4-8 semanas</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="hover-lift text-lg px-8">
                  Solicitar Consulta
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="hover-glow text-lg px-8 bg-transparent">
                  Descargar Brochure
                </Button>
              </div>
            </div>

            <div className="relative">
              <img
                src="/strategic-consulting-business-meeting.png"
                alt="Consultoría estratégica - reunión de negocios"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
              <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section ref={detailsRef.ref} className={`py-20 ${detailsRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground">¿Qué incluye nuestro servicio?</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nuestro servicio de consultoría estratégica es un proceso integral que te ayuda a definir el rumbo de
                  tu empresa y crear un plan de acción concreto para alcanzar tus objetivos.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: Target,
                    title: "Análisis FODA Completo",
                    description: "Evaluación exhaustiva de fortalezas, oportunidades, debilidades y amenazas",
                  },
                  {
                    icon: BarChart3,
                    title: "Planificación Estratégica",
                    description: "Desarrollo de objetivos SMART y estrategias específicas para alcanzarlos",
                  },
                  {
                    icon: TrendingUp,
                    title: "Roadmap de Crecimiento",
                    description: "Hoja de ruta detallada con hitos y métricas de seguimiento",
                  },
                  {
                    icon: Users,
                    title: "KPIs y Métricas",
                    description: "Definición de indicadores clave para medir el progreso y éxito",
                  },
                ].map((item, index) => (
                  <Card key={index} className="hover-lift">
                    <CardContent className="p-6 space-y-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="hover-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span>Beneficios Clave</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Claridad en la dirección estratégica",
                    "Optimización de recursos",
                    "Ventaja competitiva sostenible",
                    "Crecimiento acelerado",
                    "Toma de decisiones informada",
                    "Alineación del equipo",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground hover-lift">
                <CardContent className="p-6 text-center space-y-4">
                  <h3 className="text-xl font-bold">¿Necesitas más información?</h3>
                  <p className="text-primary-foreground/90">
                    Agenda una llamada gratuita de 30 minutos para discutir tu proyecto
                  </p>
                  <Button variant="secondary" className="w-full hover-glow">
                    Agendar Llamada
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        ref={processRef.ref}
        className={`py-20 bg-muted/50 ${processRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="hover-glow">
              Nuestro Proceso
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Cómo desarrollamos tu <span className="text-primary">estrategia</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                week: "Semana 1-2",
                title: "Diagnóstico",
                description: "Análisis profundo de tu situación actual, mercado y competencia",
                tasks: ["Entrevistas con stakeholders", "Análisis financiero", "Benchmarking competitivo"],
              },
              {
                week: "Semana 3-4",
                title: "Estrategia",
                description: "Desarrollo de la estrategia y definición de objetivos",
                tasks: ["Definición de visión/misión", "Objetivos SMART", "Estrategias específicas"],
              },
              {
                week: "Semana 5-6",
                title: "Planificación",
                description: "Creación del roadmap y plan de implementación",
                tasks: ["Roadmap detallado", "Asignación de recursos", "Cronograma de actividades"],
              },
              {
                week: "Semana 7-8",
                title: "Entrega",
                description: "Presentación final y transferencia de conocimiento",
                tasks: ["Documento estratégico", "Presentación ejecutiva", "Plan de seguimiento"],
              },
            ].map((phase, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6 space-y-4">
                  <Badge variant="secondary" className="text-xs">
                    {phase.week}
                  </Badge>
                  <h3 className="text-xl font-semibold text-foreground">{phase.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{phase.description}</p>
                  <div className="space-y-2">
                    {phase.tasks.map((task, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-3 h-3 text-primary flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Testimonials */}
      <section ref={resultsRef.ref} className={`py-20 ${resultsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="hover-glow">
              Resultados Comprobados
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Casos de <span className="text-primary">éxito</span> reales
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { metric: "150%", label: "Crecimiento promedio en ingresos" },
                  { metric: "85%", label: "Mejora en eficiencia operativa" },
                  { metric: "200%", label: "Aumento en productividad" },
                  { metric: "95%", label: "Satisfacción del cliente" },
                ].map((stat, index) => (
                  <div key={index} className="text-center space-y-2 hover-lift">
                    <div className="text-3xl font-bold text-primary">{stat.metric}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="hover-lift">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-muted-foreground" />
                <p className="text-muted-foreground leading-relaxed">
                  "La consultoría estratégica de BusinessConsult transformó completamente nuestra empresa. En 6 meses
                  logramos claridad total en nuestros objetivos y aumentamos nuestros ingresos un 180%. Su metodología
                  es excepcional."
                </p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-foreground">Carlos Mendoza</div>
                  <div className="text-sm text-muted-foreground">CEO, TechInnovate Solutions</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">¿Listo para definir tu estrategia?</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">
            Comienza con una consulta gratuita y descubre cómo podemos transformar tu visión en una estrategia ganadora
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="hover-lift text-lg px-8">
              Solicitar Consulta Gratuita
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-glow text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Llamar Ahora
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
