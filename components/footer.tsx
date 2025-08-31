import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">BC</span>
              </div>
              <span className="font-bold text-xl text-foreground">BusinessConsult</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transformamos tu negocio con estrategias de marketing innovadoras y consultoría especializada para
              impulsar tu crecimiento.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover-glow">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-glow">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-glow">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/servicios/consultoria-estrategica"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Consultoría Estratégica
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/marketing-digital"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Marketing Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/analisis-mercado"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Análisis de Mercado
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/optimizacion-procesos"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Optimización de Procesos
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sobre-nosotros" className="text-muted-foreground hover:text-primary transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/casos-exito" className="text-muted-foreground hover:text-primary transition-colors">
                  Casos de Éxito
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-muted-foreground hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contacto</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+34 900 123 456</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>info@businessconsult.es</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Madrid, España</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm">Newsletter</h4>
              <div className="flex space-x-2">
                <Input placeholder="Tu email" className="text-sm" />
                <Button size="sm" className="hover-lift">
                  Suscribir
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2024 BusinessConsult. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
