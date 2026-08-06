import Image from "next/image"
import { MapPin, MessageCircle, CalendarDays } from "lucide-react"
import { WHATSAPP_URL, CITY } from "@/lib/contact"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border bg-background">
      {/* Faixa CMYK decorativa superior */}
      <div className="flex h-2 w-full">
        <div className="flex-1 bg-cyan" />
        <div className="flex-1 bg-magenta" />
        <div className="flex-1 bg-yellow" />
        <div className="flex-1 bg-ink" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-sans text-sm font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            {CITY}
          </span>

          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-foreground text-balance md:text-7xl">
            Calendários que ficam o ano{" "}
            <span className="text-accent">inteiro</span> à vista
          </h1>

          <p className="mt-5 max-w-md font-sans text-lg leading-relaxed text-muted-foreground text-pretty">
            A gráfica <strong className="text-foreground">Folhinhas.com</strong> é especialista em
            calendários: ímãs de geladeira, blocos A e B, calendários de mesa grande e pequena.
            Qualidade em impressão CMYK e preço de fábrica.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-accent-foreground transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-5 w-5" />
              Pedir orçamento
            </a>
            <a
              href="#calendarios"
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-foreground px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              <CalendarDays className="h-5 w-5" />
              Ver modelos
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div
            className="absolute inset-0 -z-10 rounded-full bg-yellow/20 blur-2xl"
            aria-hidden="true"
          />
          <Image
            src="/logo-folhinhas.jpg"
            alt="Logo circular CMYK da gráfica Folhinhas.com"
            width={420}
            height={420}
            className="h-auto w-64 rounded-full shadow-xl md:w-96"
            priority
          />
        </div>
      </div>
    </section>
  )
}
