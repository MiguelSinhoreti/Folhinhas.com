"use client"

import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { PHONE_RAW } from "@/lib/contact"

type Calendar = {
  id: string
  name: string
  image: string
  description: string
  accent: "cyan" | "magenta" | "yellow" | "ink"
}

const calendars: Calendar[] = [
  {
    id: "ima-geladeira",
    name: "Ímã de Geladeira",
    image: "/produto-ima-geladeira.png",
    description:
      "O clássico que fica na geladeira o ano todo. Ímã resistente com o ano completo — ideal para divulgar sua marca todos os dias.",
    accent: "cyan",
  },
  {
    id: "bloco-a",
    name: "Calendário de Bloco A",
    image: "/calendario-bloco-a.jpg",
    description:
      "Folhinha de bloco compacta, mês a mês, com espaço para anotações e sua logomarca no topo. Modelo mais econômico e prático.",
    accent: "magenta",
  },
  {
    id: "bloco-b",
    name: "Calendário de Bloco B",
    image: "/calendario-bloco-b.png",
    description:
      "Bloco maior com grade completa dos dias da semana, fases da lua e área de lembretes. Excelente visualização e destaque para o seu logo.",
    accent: "yellow",
  },
  {
    id: "mesa-grande",
    name: "Calendário de Mesa Grande",
    image: "/produto-mesa-grande.png",
    description:
      "Calendário de mesa com base triangular e espiral, tamanho grande. Presença sobre a mesa do cliente durante todo o ano.",
    accent: "ink",
  },
  {
    id: "mesa-pequena",
    name: "Calendário de Mesa Pequena",
    image: "/produto-mesa-pequena.png",
    description:
      "Versão compacta do calendário de mesa. Ocupa pouco espaço e mantém sua marca sempre à vista, com ótimo custo-benefício.",
    accent: "cyan",
  },
]

const accentBar: Record<Calendar["accent"], string> = {
  cyan: "bg-cyan",
  magenta: "bg-magenta",
  yellow: "bg-yellow",
  ink: "bg-ink",
}

function waLink(name: string) {
  const text = `Olá! Tenho interesse no *${name}*. Poderiam me passar um orçamento?`
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(text)}`
}

export function Calendars() {
  return (
    <section id="calendarios" className="border-b border-border bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <span className="font-display text-lg font-bold uppercase tracking-widest text-accent">
            Nossa especialidade
          </span>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-foreground text-balance md:text-5xl">
            Linha completa de calendários
          </h2>
          <p className="mt-4 font-sans text-lg leading-relaxed text-muted-foreground text-pretty">
            Escolha o modelo ideal para o seu público e solicite um orçamento sem compromisso.
            Personalizamos com a sua marca, cores e informações de contato.
          </p>
        </div>

        <div id="produtos" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {calendars.map((cal) => (
            <article
              key={cal.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className={`h-1.5 w-full ${accentBar[cal.accent]}`} />
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <Image
                  src={cal.image || "/placeholder.svg"}
                  alt={`Modelo de ${cal.name} da Folhinhas.com`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-foreground">
                  {cal.name}
                </h3>
                <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-muted-foreground">
                  {cal.description}
                </p>
                <a
                  href={waLink(cal.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border-2 border-foreground px-4 py-2.5 font-display text-base font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-accent hover:border-accent hover:text-accent-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  Orçar este modelo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
