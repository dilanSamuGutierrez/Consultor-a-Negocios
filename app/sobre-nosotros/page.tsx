"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Users,
  Target,
  Award,
  CheckCircle,
  Heart,
  Lightbulb,
  Shield,
  Star,
  Quote,
  Linkedin,
  Mail,
  Calendar,
} from "lucide-react"

export default function SobreNosotrosPage() {
  const storyRef = useScrollAnimation()
  const valuesRef = useScrollAnimation()
  const teamRef = useScrollAnimation()
  const methodologyRef = useScrollAnimation()
  const credentialsRef = useScrollAnimation()

  const teamMembers = [
    {
      name: "María González",
      role: "CEO & Fundadora",
      experience: "15+ años",
      specialization: "Estrategia Empresarial",
      description:
        "MBA por IESE, ex-consultora en McKinsey. Especialista en transformación digital y crecimiento empresarial.",
      image: "/team-maria-gonzalez-ceo.png",
      linkedin: "#",
      email: "maria@businessconsult.es",
    },
    {
      name: "Carlos Ruiz",
      role: "Director de Marketing",
      experience: "12+ años",
      specialization: "Marketing Digital",
      description: "Experto en marketing digital y growth hacking. Ha liderado campañas para más de 200 empresas.",
      image: "/team-carlos-ruiz-marketing.png",
      linkedin: "#",
      email: "carlos@businessconsult.es",
    },
    {
      name: "Ana Martín",
      role: "Consultora Senior",
      experience: "10+ años",
      specialization: "Análisis de Datos",
      description: "Especialista en business intelligence y análisis de mercado. PhD en Estadística Aplicada.",
      image: "/team-ana-martin-analyst.png",
      linkedin: "#",
      email: "ana@businessconsult.es",
    },
    {
      name: "David López",
      role: "Director de Operaciones",
      experience: "8+ años",
      specialization: "Optimización de Procesos",
      description: "Experto en lean management y automatización. Certificado Six Sigma Black Belt.",
      image: "/team-david-lopez-operations.png",
      linkedin: "#",
      email: "david@businessconsult.es",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Orientación a Resultados",
      description: "Nos comprometemos con objetivos medibles y resultados tangibles que impulsen tu crecimiento.",
    },
    {
      icon: Heart,
      title: "Pasión por la Excelencia",
      description: "Cada proyecto es una oportunidad para superar expectativas y crear valor excepcional.",
    },
    {
      icon: Users,
      title: "Colaboración Auténtica",
      description: "Trabajamos como una extensión de tu equipo, con transparencia y comunicación constante.",
    },
    {
      icon: Lightbulb,
      title: "Innovación Continua",
      description: "Aplicamos las últimas metodologías y tecnologías para mantenerte a la vanguardia.",
    },
  ]

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <HeroSection
        title="Transformamos negocios desde 2014"
        subtitle="Sobre Nosotros"
        description="Somos un equipo de consultores especializados en impulsar el crecimiento de empresas a través de estrategias innovadoras y soluciones personalizadas."
        variant="alt"
        icon="/business-team-strategy-meeting.png"
        stats={[
          { label: "Empresas transformadas", value: "500+" },
          { label: "Años de experiencia", value: "10+" },
          { label: "Satisfacción del cliente", value: "95%" },
        ]}
        ctaText="Conoce Nuestro Equipo"
        ctaHref="#team"
      />

      {/* Our Story */}
      <section
        ref={storyRef.ref}
        className={`py-16 lg:py-24 ${storyRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div className="space-y-4 lg:space-y-6">
                <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
                  Nuestra Historia
                </Badge>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
                  Una visión que se convirtió en <span className="gradient-text">realidad</span>
                </h2>
              </div>

              <div className="space-y-4 lg:space-y-6 text-muted-foreground leading-relaxed text-sm lg:text-base">
                <p>
                  BusinessConsult nació en 2014 con una misión clara: democratizar el acceso a consultoría de alta
                  calidad para empresas de todos los tamaños. Fundada por María González, ex-consultora de McKinsey,
                  comenzamos como un pequeño equipo con grandes ambiciones.
                </p>
                <p>
                  A lo largo de los años, hemos crecido hasta convertirnos en una consultora de referencia, manteniendo
                  siempre nuestro enfoque personalizado y orientado a resultados. Cada cliente es único, y cada solución
                  que desarrollamos refleja esa singularidad.
                </p>
                <p>
                  Hoy, con más de 500 empresas transformadas y un equipo multidisciplinar de expertos, seguimos
                  comprometidos con nuestra visión original: ser el socio estratégico que impulse el crecimiento
                  sostenible de tu negocio.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                {[
                  { year: "2014", milestone: "Fundación de BusinessConsult" },
                  { year: "2017", milestone: "100 empresas transformadas" },
                  { year: "2020", milestone: "Expansión del equipo" },
                  { year: "2024", milestone: "500+ clientes satisfechos" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="space-y-2 hover-lift p-3 lg:p-4 rounded-lg hover:bg-muted/30 transition-colors"
                  >
                    <div className="text-xl lg:text-2xl xl:text-3xl font-bold gradient-text">{item.year}</div>
                    <div className="text-xs lg:text-sm text-muted-foreground leading-tight">{item.milestone}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <img
                src="/about-us-business-consulting-team.png"
                alt="Línea de tiempo del crecimiento de BusinessConsult"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
              <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 w-full h-full bg-secondary/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section
        ref={valuesRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${valuesRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Nuestros Valores
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Los principios que nos <span className="gradient-text">guían</span>
            </h2>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-20">
            <Card className="hover-lift bg-background/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-lg lg:text-xl">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 hero-gradient rounded-xl flex items-center justify-center shadow-lg">
                    <Target className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <span>Nuestra Misión</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                  Empoderar a las empresas con estrategias innovadoras y soluciones personalizadas que impulsen su
                  crecimiento sostenible y les permitan alcanzar su máximo potencial en un mercado competitivo.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift bg-background/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-lg lg:text-xl">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 hero-gradient rounded-xl flex items-center justify-center shadow-lg">
                    <Lightbulb className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <span>Nuestra Visión</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                  Ser la consultora de referencia en España, reconocida por nuestra excelencia, innovación y compromiso
                  con el éxito de nuestros clientes, transformando el panorama empresarial hacia un futuro más próspero.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover-lift text-center bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6 lg:p-8 space-y-4 lg:space-y-6">
                  <div className="w-12 h-12 lg:w-16 lg:h-16 mx-auto hero-gradient rounded-xl flex items-center justify-center shadow-lg">
                    <value.icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        id="team"
        ref={teamRef.ref}
        className={`py-16 lg:py-24 ${teamRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-20">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Nuestro Equipo
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground text-balance">
              Conoce a los <span className="gradient-text">expertos</span> detrás de tu éxito
            </h2>
            <p className="text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              Un equipo multidisciplinar de profesionales con amplia experiencia en consultoría y marketing
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="hover-lift group bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-48 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-2">
                      <Button size="sm" variant="secondary" className="p-2 w-8 h-8">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="p-2 w-8 h-8">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 lg:p-6 space-y-3 lg:space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg lg:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium text-sm lg:text-base">{member.role}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 text-xs lg:text-sm text-muted-foreground">
                      <span>{member.experience}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{member.specialization}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-xs lg:text-sm leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section
        ref={methodologyRef.ref}
        className={`py-20 bg-muted/50 ${methodologyRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="hover-glow">
                  Nuestra Metodología
                </Badge>
                <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
                  El método <span className="text-primary">TRANSFORM</span>
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
                  Una metodología propia desarrollada a lo largo de 10 años, refinada con más de 500 proyectos exitosos
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { letter: "T", word: "Target", description: "Definición clara de objetivos y metas" },
                  { letter: "R", word: "Research", description: "Investigación profunda del mercado y competencia" },
                  { letter: "A", word: "Analyze", description: "Análisis exhaustivo de la situación actual" },
                  { letter: "N", word: "Navigate", description: "Navegación estratégica hacia las soluciones" },
                  { letter: "S", word: "Strategy", description: "Desarrollo de estrategias personalizadas" },
                  { letter: "F", word: "Focus", description: "Enfoque en la implementación efectiva" },
                  { letter: "O", word: "Optimize", description: "Optimización continua de resultados" },
                  { letter: "R", word: "Results", description: "Resultados medibles y sostenibles" },
                  { letter: "M", word: "Monitor", description: "Monitoreo y seguimiento constante" },
                ].map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 hover-lift p-3 rounded-lg hover:bg-background/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      {step.letter}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-foreground">{step.word}</h3>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="/transform-methodology-diagram.png"
                alt="Diagrama de la metodología TRANSFORM"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
              <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Certifications */}
      <section
        ref={credentialsRef.ref}
        className={`py-20 ${credentialsRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="hover-glow">
              Credenciales y Reconocimientos
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Respaldados por la <span className="text-primary">excelencia</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Award,
                title: "Certificaciones",
                items: ["Google Partner Premier", "HubSpot Diamond Partner", "Six Sigma Black Belt", "PMP Certified"],
              },
              {
                icon: Star,
                title: "Reconocimientos",
                items: [
                  "Top Consulting Firm 2023",
                  "Best Digital Agency",
                  "Excellence in Strategy",
                  "Client Choice Award",
                ],
              },
              {
                icon: Shield,
                title: "Membresías",
                items: [
                  "Cámara de Comercio",
                  "Asociación Española de Consultores",
                  "Marketing Association",
                  "Business Network",
                ],
              },
            ].map((credential, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <credential.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{credential.title}</h3>
                  <ul className="space-y-2">
                    {credential.items.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Client Testimonial */}
          <Card className="hover-lift max-w-4xl mx-auto">
            <CardContent className="p-8 text-center space-y-6">
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                ))}
              </div>
              <Quote className="w-12 h-12 text-muted-foreground mx-auto" />
              <blockquote className="text-xl text-muted-foreground leading-relaxed italic">
                "BusinessConsult no es solo una consultora, son verdaderos socios estratégicos. Su metodología TRANSFORM
                revolucionó nuestra empresa y nos llevó a triplicar nuestros ingresos en menos de 18 meses. Su equipo
                combina experiencia técnica con una pasión genuina por el éxito de sus clientes."
              </blockquote>
              <div className="border-t pt-6">
                <div className="font-semibold text-foreground text-lg">Roberto Sánchez</div>
                <div className="text-muted-foreground">CEO, InnovaTech Solutions</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 hero-gradient-vertical text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            ¿Listo para conocernos mejor?
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            Agenda una reunión con nuestro equipo y descubre cómo podemos ser tu socio estratégico ideal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              variant="secondary"
              className="hover-lift text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 bg-white text-primary hover:bg-white/90"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Agendar Reunión
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-glow text-base lg:text-lg px-6 lg:px-8 py-3 lg:py-4 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Descargar Brochure
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
