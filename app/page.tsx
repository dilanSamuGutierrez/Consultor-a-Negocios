"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { TrendingUp, Target, Users, BarChart3, CheckCircle, ArrowRight, Star, Quote, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const servicesRef = useScrollAnimation()
  const statsRef = useScrollAnimation()
  const testimonialsRef = useScrollAnimation()

  return (
    <div className="space-y-0">
      <HeroSection
        title="Transforma tu negocio con estrategias innovadoras"
        subtitle="✨ Consultoría Especializada"
        description="Impulsa el crecimiento de tu empresa con nuestras soluciones de consultoría de negocios y marketing digital. Más de 500 empresas confían en nosotros."
        variant="gradient"
        icon="/digital-marketing-campaign-analytics.png"
        stats={[
          { label: "Empresas Transformadas", value: "500+" },
          { label: "Tasa de Satisfacción", value: "95%" },
          { label: "Años de Experiencia", value: "10+" },
        ]}
      />

      {/* Services Preview */}
      <section
        ref={servicesRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${servicesRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Nuestros Servicios
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Soluciones integrales para tu <span className="gradient-text">crecimiento</span>
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Ofrecemos servicios especializados diseñados para impulsar tu negocio hacia el siguiente nivel
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Consultoría Estratégica",
                description: "Desarrollamos estrategias personalizadas para optimizar tu modelo de negocio",
                color: "text-primary",
                href: "/servicios/consultoria-estrategica",
              },
              {
                icon: Target,
                title: "Marketing Digital",
                description: "Campañas digitales efectivas que generan resultados medibles",
                color: "text-secondary",
                href: "/servicios/marketing-digital",
              },
              {
                icon: BarChart3,
                title: "Análisis de Mercado",
                description: "Insights profundos sobre tu mercado y competencia",
                color: "text-accent",
                href: "/servicios/analisis-mercado",
              },
              {
                icon: Users,
                title: "Optimización de Procesos",
                description: "Mejoramos la eficiencia operativa de tu organización",
                color: "text-primary",
                href: "/servicios/optimizacion-procesos",
              },
            ].map((service, index) => (
              <Link key={index} href={service.href}>
                <Card className="hover-lift group cursor-pointer border-0 shadow-lg bg-background/80 backdrop-blur-sm h-full">
                  <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6 h-full flex flex-col">
                    <div
                      className={`w-12 h-12 lg:w-16 lg:h-16 rounded-xl hero-gradient flex items-center justify-center group-hover:animate-pulse-glow transition-all duration-300 shadow-lg`}
                    >
                      <service.icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm lg:text-base leading-relaxed flex-grow">
                      {service.description}
                    </p>
                    <div className="flex items-center text-primary text-sm lg:text-base font-medium group-hover:translate-x-2 transition-transform pt-2">
                      Saber más <ArrowRight className="ml-2 w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12 lg:mt-16">
            <Link href="/servicios">
              <Button
                size="lg"
                variant="outline"
                className="hover-glow bg-transparent text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4"
              >
                Ver Todos los Servicios
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section
        ref={statsRef.ref}
        className={`py-16 lg:py-24 hero-gradient text-white ${statsRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-center">
            {[
              { number: "500+", label: "Empresas Transformadas", icon: Users },
              { number: "95%", label: "Tasa de Satisfacción", icon: Star },
              { number: "150%", label: "Crecimiento Promedio", icon: TrendingUp },
              { number: "10+", label: "Años de Experiencia", icon: CheckCircle },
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

      <section
        ref={testimonialsRef.ref}
        className={`py-16 lg:py-24 ${testimonialsRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Testimonios
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Lo que dicen nuestros <span className="gradient-text">clientes</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                name: "María González",
                company: "TechStart Solutions",
                content:
                  "BusinessConsult transformó completamente nuestra estrategia de marketing. En 6 meses aumentamos nuestras ventas un 200%.",
                rating: 5,
              },
              {
                name: "Carlos Ruiz",
                company: "Innovate Corp",
                content:
                  "Su enfoque estratégico y conocimiento del mercado nos ayudó a expandirnos internacionalmente con éxito.",
                rating: 5,
              },
              {
                name: "Ana Martín",
                company: "GrowthLab",
                content:
                  "Profesionales excepcionales. Su consultoría nos permitió optimizar procesos y reducir costos en un 40%.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="hover-lift bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 lg:w-5 lg:h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-muted-foreground" />
                  <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">"{testimonial.content}"</p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground text-base lg:text-lg">{testimonial.name}</div>
                    <div className="text-sm lg:text-base text-muted-foreground">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 hero-gradient-alt text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            Agenda una consulta gratuita y descubre cómo podemos impulsar tu crecimiento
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
              Llamar Ahora
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
