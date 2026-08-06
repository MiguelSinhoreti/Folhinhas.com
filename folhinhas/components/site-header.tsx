"use client"

import Image from "next/image"
import { Phone } from "lucide-react"
import { WHATSAPP_URL } from "@/lib/contact"

const links = [
  { href: "#produtos", label: "Produtos" },
  { href: "#calendarios", label: "Calendários" },
  { href: "#orcamento", label: "Orçamento" },
  { href: "#contato", label: "Contato" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/logo-folhinhas.jpg"
            alt="Logo da gráfica Folhinhas.com"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full"
            priority
          />
          <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-foreground">
            Folhinhas
            <span className="text-accent">.com</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-lg font-semibold uppercase tracking-wide text-foreground/70 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-display text-base font-bold uppercase tracking-wide text-accent-foreground transition-opacity hover:opacity-90"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Orçamento</span>
        </a>
      </div>
    </header>
  )
}
