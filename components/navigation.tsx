"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown, Menu, X, Sparkles } from "lucide-react"

const navigationItems = [
  { name: "Inicio", href: "/" },
  {
    name: "Servicios",
    href: "/servicios",
    submenu: [
      { name: "Consultoría Estratégica", href: "/servicios/consultoria-estrategica" },
      { name: "Marketing Digital", href: "/servicios/marketing-digital" },
      { name: "Análisis de Mercado", href: "/servicios/analisis-mercado" },
      { name: "Optimización de Procesos", href: "/servicios/optimizacion-procesos" },
    ],
  },
  { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  { name: "Casos de Éxito", href: "/casos-exito" },
  { name: "Blog", href: "/blog" },
  { name: "Contacto", href: "/contacto" },
]

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-background/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <Link href="/" className="flex items-center space-x-3 hover-glow group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 hero-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:animate-pulse-glow transition-all duration-300">
              <Sparkles className="text-white w-5 h-5 lg:w-6 lg:h-6" />
            </div>
            <span className="font-bold text-xl lg:text-2xl gradient-text">BusinessConsult</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navigationItems.map((item) => (
              <div key={item.name}>
                {item.submenu ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="flex items-center space-x-1 hover:text-primary hover:bg-primary/10 menu-item-hover px-3 py-2 lg:px-4 lg:py-2 text-sm lg:text-base font-medium transition-all duration-300"
                      >
                        <span>{item.name}</span>
                        <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 lg:w-64 bg-background/95 backdrop-blur-md border border-border/50 shadow-xl">
                      {item.submenu.map((subItem) => (
                        <DropdownMenuItem key={subItem.name} asChild>
                          <Link
                            href={subItem.href}
                            className="w-full hover:text-primary hover:bg-primary/10 transition-all duration-300 px-3 py-2 text-sm lg:text-base"
                          >
                            {subItem.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-primary transition-all duration-300 font-medium menu-item-hover px-3 py-2 lg:px-4 lg:py-2 text-sm lg:text-base rounded-lg hover:bg-primary/10"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Button className="hero-gradient hover-lift text-white font-semibold px-4 py-2 lg:px-6 lg:py-3 text-sm lg:text-base ml-4 shadow-lg">
              Consulta Gratuita
            </Button>
          </div>

          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="hover:bg-primary/10 hover:text-primary transition-all duration-300 w-10 h-10"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in-up bg-background/95 backdrop-blur-md">
            <div className="flex flex-col space-y-2">
              {navigationItems.map((item) => (
                <div key={item.name} className="px-2">
                  {item.submenu ? (
                    <div className="space-y-2">
                      <span className="font-semibold text-foreground block py-3 px-3 text-base lg:text-lg gradient-text">
                        {item.name}
                      </span>
                      <div className="pl-4 space-y-1 border-l-2 border-primary/30">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block py-2 px-3 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 rounded-lg text-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-3 px-3 text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 font-medium rounded-lg text-base"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              <div className="px-2 pt-4">
                <Button
                  className="w-full hero-gradient hover-lift text-white font-semibold py-3 text-base shadow-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Consulta Gratuita
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
