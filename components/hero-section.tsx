"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface HeroSectionProps {
  title: string
  subtitle: string
  description: string
  ctaText?: string
  ctaHref?: string
  variant?: "default" | "gradient" | "vertical" | "alt"
  icon?: React.ReactNode
  stats?: Array<{ label: string; value: string }>
}

export function HeroSection({
  title,
  subtitle,
  description,
  ctaText = "Comenzar Ahora",
  ctaHref = "/contacto",
  variant = "default",
  icon,
  stats,
}: HeroSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  const getGradientClass = () => {
    switch (variant) {
      case "gradient":
        return "hero-gradient"
      case "vertical":
        return "hero-gradient-vertical"
      case "alt":
        return "hero-gradient-alt"
      default:
        return "bg-gradient-to-br from-background via-muted to-background"
    }
  }

  return (
<section
  ref={ref}
  className={`relative py-20 lg:py-28 overflow-hidden ${getGradientClass()}`}
>
  {/* Background Pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent_50%)]" />
    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(168,85,247,0.05)_50%,transparent_75%)]" />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    {/* Columna Izquierda: Texto */}
    <div className="space-y-6 text-left">
      {/* Subtítulo */}
      {subtitle && (
        <span
          className={`inline-block mb-2 px-4 py-1.5 text-sm lg:text-base font-medium rounded-full border ${
            variant !== "default"
              ? "text-white border-white/20 bg-white/10"
              : "text-primary border-primary/30 bg-primary/5"
          }`}
        >
          {subtitle}
        </span>
      )}

      {/* Título */}
      <h1
        className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight ${
          variant !== "default" ? "text-white" : "gradient-text"
        } ${isVisible ? "animate-fade-in-up" : "opacity-0"} transition-all duration-700`}
      >
        {title}
      </h1>

      {/* Descripción */}
      <p
        className={`text-lg lg:text-xl max-w-xl ${
          variant !== "default" ? "text-white/80" : "text-muted-foreground"
        } ${isVisible ? "animate-fade-in-up" : "opacity-0"} transition-all duration-700 delay-200`}
      >
        {description}
      </p>

      {/* CTA */}
      <div
        className={`pt-4 flex flex-wrap gap-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"} transition-all duration-700 delay-300`}
      >
        <Button
          size="lg"
          className={`${
            variant !== "default"
              ? "bg-white text-primary hover:bg-white/90"
              : "hero-gradient text-white"
          } font-semibold px-8 py-4 text-base lg:text-lg shadow-md rounded-xl hover-lift`}
        >
          {ctaText}
          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>

    {/* Columna Derecha: Imagen (antes icon) */}
    {/* Columna Derecha: Imagen (antes icon) */}
<div className="flex justify-center lg:justify-end">
  {icon && (
    <img
      src={icon}
      alt="Hero Illustration"
      className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl rounded-3xl shadow-2xl object-cover"
    />
  )}
</div>

  </div>
</section>


  )
}
