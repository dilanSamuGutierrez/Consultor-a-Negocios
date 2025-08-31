"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { HeroSection } from "@/components/hero-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Calendar,
  CheckCircle,
  ArrowRight,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react"
import { useState } from "react"

export default function ContactoPage() {
  const formRef = useScrollAnimation()
  const infoRef = useScrollAnimation()
  const mapRef = useScrollAnimation()
  const faqRef = useScrollAnimation()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    budget: "",
    timeline: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Teléfono",
      details: ["+34 900 123 456", "+34 911 234 567"],
      description: "Lunes a Viernes, 9:00 - 18:00",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@businessconsult.es", "consultas@businessconsult.es"],
      description: "Respuesta en menos de 24 horas",
    },
    {
      icon: MapPin,
      title: "Oficina Principal",
      details: ["Calle Serrano 123, 4º Planta", "28006 Madrid, España"],
      description: "Visitas con cita previa",
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      details: ["Lunes - Viernes: 9:00 - 18:00", "Sábados: 10:00 - 14:00"],
      description: "Consultas urgentes 24/7",
    },
  ]

  const services = [
    "Consultoría Estratégica",
    "Marketing Digital",
    "Análisis de Mercado",
    "Optimización de Procesos",
    "Transformación Digital",
    "Otro (especificar en mensaje)",
  ]

  const budgetRanges = [
    "Menos de €5,000",
    "€5,000 - €15,000",
    "€15,000 - €30,000",
    "€30,000 - €50,000",
    "Más de €50,000",
    "A definir",
  ]

  const timelineOptions = [
    "Inmediato (1-2 semanas)",
    "Corto plazo (1-2 meses)",
    "Medio plazo (3-6 meses)",
    "Largo plazo (6+ meses)",
    "Flexible",
  ]

  const faqs = [
    {
      question: "¿Cuánto tiempo toma obtener una respuesta?",
      answer:
        "Respondemos a todas las consultas en menos de 24 horas durante días laborables. Para consultas urgentes, ofrecemos atención inmediata por teléfono.",
    },
    {
      question: "¿Ofrecen consultas gratuitas?",
      answer:
        "Sí, ofrecemos una consulta inicial gratuita de 30 minutos para evaluar tus necesidades y determinar cómo podemos ayudarte mejor.",
    },
    {
      question: "¿Trabajan con empresas de todos los tamaños?",
      answer:
        "Trabajamos con empresas desde startups hasta grandes corporaciones. Nuestras soluciones se adaptan al tamaño y necesidades específicas de cada cliente.",
    },
    {
      question: "¿Cuál es el proceso típico de trabajo?",
      answer:
        "Seguimos nuestra metodología TRANSFORM: evaluación inicial, análisis, estrategia, implementación y seguimiento. El proceso se personaliza según las necesidades del proyecto.",
    },
  ]

  return (
    <div className="space-y-0">
      <HeroSection
        title="Hablemos de tu proyecto"
        subtitle="Contacto"
        description="Estamos aquí para ayudarte a transformar tu negocio. Agenda una consulta gratuita y descubre cómo podemos impulsar tu crecimiento con estrategias personalizadas."
        variant="alt"
        icon="/team-ana-martin-analyst.png"
        stats={[
          { label: "Respuesta garantizada", value: "<24h" },
          { label: "Consulta inicial", value: "Gratis" },
          { label: "Años de experiencia", value: "10+" },
        ]}
        ctaText="Contactar Ahora"
        ctaHref="#contact-form"
      />

      {/* Contact Form and Info */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div
              id="contact-form"
              ref={formRef.ref}
              className={`lg:col-span-2 ${formRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            >
              <Card className="border-0 shadow-xl bg-background/80 backdrop-blur-sm">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl lg:text-3xl font-bold text-foreground">
                    Cuéntanos sobre tu proyecto
                  </CardTitle>
                  <p className="text-muted-foreground text-base lg:text-lg">
                    Completa el formulario y nos pondremos en contacto contigo en menos de 24 horas
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isSubmitted ? (
                    <div className="text-center py-12 space-y-6">
                      <div className="w-16 h-16 mx-auto hero-gradient rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">¡Mensaje enviado con éxito!</h3>
                      <p className="text-muted-foreground text-lg">
                        Gracias por contactarnos. Nuestro equipo revisará tu consulta y te responderá en menos de 24
                        horas.
                      </p>
                      <Button
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormData({
                            name: "",
                            email: "",
                            company: "",
                            phone: "",
                            service: "",
                            message: "",
                            budget: "",
                            timeline: "",
                          })
                        }}
                        variant="outline"
                        className="hover-glow bg-transparent"
                      >
                        Enviar otro mensaje
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">
                            Nombre completo *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                            placeholder="Tu nombre completo"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-foreground">
                            Email corporativo *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                            placeholder="tu@empresa.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                        <div className="space-y-2">
                          <label htmlFor="company" className="text-sm font-medium text-foreground">
                            Empresa *
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                            placeholder="Nombre de tu empresa"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-foreground">
                            Teléfono
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                            placeholder="+34 600 000 000"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="service" className="text-sm font-medium text-foreground">
                          Servicio de interés *
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                        >
                          <option value="">Selecciona un servicio</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                        <div className="space-y-2">
                          <label htmlFor="budget" className="text-sm font-medium text-foreground">
                            Presupuesto estimado
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                          >
                            <option value="">Selecciona un rango</option>
                            {budgetRanges.map((range, index) => (
                              <option key={index} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="timeline" className="text-sm font-medium text-foreground">
                            Cronograma deseado
                          </label>
                          <select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base"
                          >
                            <option value="">Selecciona un plazo</option>
                            {timelineOptions.map((option, index) => (
                              <option key={index} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">
                          Mensaje *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm lg:text-base resize-none"
                          placeholder="Cuéntanos sobre tu proyecto, desafíos actuales y objetivos que quieres alcanzar..."
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full hero-gradient hover-lift text-white font-semibold py-4 text-base lg:text-lg shadow-lg"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Enviando...
                          </>
                        ) : (
                          <>
                            Enviar Mensaje
                            <Send className="ml-2 w-5 h-5" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        Al enviar este formulario, aceptas que procesemos tus datos para responder a tu consulta.
                        Consulta nuestra política de privacidad para más información.
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div
              ref={infoRef.ref}
              className={`space-y-6 lg:space-y-8 ${infoRef.isVisible ? "animate-slide-in-left" : "opacity-0"}`}
            >
              <div className="space-y-4">
                <Badge variant="outline" className="hover-glow text-sm px-3 py-1">
                  Información de Contacto
                </Badge>
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Múltiples formas de <span className="gradient-text">conectar</span>
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Elige la forma que prefieras para ponerte en contacto con nosotros
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover-lift border-0 shadow-lg bg-background/80 backdrop-blur-sm">
                    <CardContent className="p-4 lg:p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 hero-gradient rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                          <info.icon className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                        <div className="space-y-1 flex-1">
                          <h3 className="font-semibold text-foreground text-base lg:text-lg">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <p key={idx} className="text-muted-foreground text-sm lg:text-base">
                              {detail}
                            </p>
                          ))}
                          <p className="text-primary text-xs lg:text-sm font-medium">{info.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Media */}
              <Card className="border-0 shadow-lg bg-background/80 backdrop-blur-sm">
                <CardContent className="p-4 lg:p-6 space-y-4">
                  <h3 className="font-semibold text-foreground text-base lg:text-lg">Síguenos en redes sociales</h3>
                  <div className="flex space-x-3">
                    {[
                      { icon: Linkedin, href: "#", color: "hover:text-blue-600" },
                      { icon: Twitter, href: "#", color: "hover:text-blue-400" },
                      { icon: Instagram, href: "#", color: "hover:text-pink-600" },
                      { icon: Youtube, href: "#", color: "hover:text-red-600" },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className={`w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground transition-colors ${social.color} hover-lift`}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="space-y-3">
                <Button className="w-full hero-gradient hover-lift text-white font-semibold py-3 shadow-lg">
                  <Calendar className="mr-2 w-5 h-5" />
                  Agendar Consulta Gratuita
                </Button>
                <Button variant="outline" className="w-full hover-glow bg-transparent">
                  <Phone className="mr-2 w-5 h-5" />
                  Llamar Ahora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section
        ref={mapRef.ref}
        className={`py-16 lg:py-24 bg-muted/30 ${mapRef.isVisible ? "animate-scale-in" : "opacity-0"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Nuestra Ubicación
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Visítanos en el <span className="gradient-text">corazón</span> de Madrid
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Estamos ubicados en una zona privilegiada de Madrid, con fácil acceso en transporte público y privado
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="h-64 lg:h-96 bg-muted flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <MapPin className="w-12 h-12 mx-auto text-primary" />
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">Mapa Interactivo</h3>
                      <p className="text-muted-foreground">Calle Serrano 123, 4º Planta</p>
                      <p className="text-muted-foreground">28006 Madrid, España</p>
                    </div>
                    <Button variant="outline" className="hover-glow bg-transparent">
                      Ver en Google Maps
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-background/80 backdrop-blur-sm">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-foreground text-lg">Cómo llegar</h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong>Metro:</strong> Línea 4 (Serrano) - 2 min caminando
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong>Autobús:</strong> Líneas 1, 9, 19, 51, 74
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong>Parking:</strong> Parking Serrano (50m)
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-background/80 backdrop-blur-sm">
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-foreground text-lg">Horarios de oficina</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lunes - Viernes</span>
                      <span className="font-medium text-foreground">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sábados</span>
                      <span className="font-medium text-foreground">10:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Domingos</span>
                      <span className="font-medium text-foreground">Cerrado</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-primary font-medium">Consultas urgentes disponibles 24/7</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef.ref} className={`py-16 lg:py-24 ${faqRef.isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 lg:space-y-6 mb-12 lg:mb-16">
            <Badge variant="outline" className="hover-glow text-sm lg:text-base px-4 py-2">
              Preguntas Frecuentes
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Resolvemos tus <span className="gradient-text">dudas</span>
            </h2>
          </div>

          <div className="space-y-4 lg:space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="hover-lift border-0 shadow-lg bg-background/80 backdrop-blur-sm">
                <CardContent className="p-6 lg:p-8 space-y-3">
                  <h3 className="font-semibold text-foreground text-base lg:text-lg">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">¿No encuentras la respuesta que buscas?</p>
            <Button variant="outline" className="hover-glow bg-transparent">
              <MessageSquare className="mr-2 w-5 h-5" />
              Contacta con nosotros
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 lg:space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-balance">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-lg lg:text-xl xl:text-2xl text-white/90 text-pretty leading-relaxed">
            No esperes más. Contacta con nosotros hoy y comienza tu camino hacia el éxito empresarial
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
              <Phone className="mr-2 w-5 h-5" />
              Llamar Ahora
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
