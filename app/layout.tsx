import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "BusinessConsult - Consultoría de Negocios y Marketing Digital",
  description:
    "Transformamos tu negocio con estrategias de marketing innovadoras y consultoría especializada. Impulsa tu crecimiento con nuestros expertos.",
  keywords:
    "consultoría de negocios, marketing digital, estrategia empresarial, análisis de mercado, optimización de procesos",
  authors: [{ name: "BusinessConsult" }],
  creator: "BusinessConsult",
  publisher: "BusinessConsult",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://businessconsult.es",
    title: "BusinessConsult - Consultoría de Negocios y Marketing Digital",
    description: "Transformamos tu negocio con estrategias de marketing innovadoras y consultoría especializada.",
    siteName: "BusinessConsult",
  },
  twitter: {
    card: "summary_large_image",
    title: "BusinessConsult - Consultoría de Negocios y Marketing Digital",
    description: "Transformamos tu negocio con estrategias de marketing innovadoras y consultoría especializada.",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
