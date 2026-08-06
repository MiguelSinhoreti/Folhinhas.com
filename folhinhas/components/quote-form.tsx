"use client"

import type React from "react"
import { useState } from "react"
import { MessageCircle } from "lucide-react"
import { PHONE_RAW } from "@/lib/contact"

const products = [
  "Ímã de Geladeira",
  "Calendário de Bloco A",
  "Calendário de Bloco B",
  "Calendário de Mesa Grande",
  "Calendário de Mesa Pequena",
  "Outro / não sei ainda",
]

const quantities = ["Até 100", "100 a 500", "500 a 1.000", "1.000 a 5.000", "Acima de 5.000"]

export function QuoteForm() {
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [product, setProduct] = useState(products[0])
  const [quantity, setQuantity] = useState(quantities[1])
  const [details, setDetails] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const lines = [
      "*Solicitação de Orçamento — Folhinhas.com*",
      "",
      `Nome: ${name || "-"}`,
      `Empresa: ${company || "-"}`,
      `Produto: ${product}`,
      `Quantidade: ${quantity}`,
      details ? `Detalhes: ${details}` : "",
    ].filter(Boolean)
    const url = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(lines.join("\n"))}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const fieldClass =
    "w-full rounded-md border border-border bg-background px-4 py-3 font-sans text-base text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30"
  const labelClass = "mb-1.5 block font-sans text-sm font-medium text-foreground"

  return (
    <section id="orcamento" className="border-b border-border bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:px-6">
        <div>
          <span className="font-display text-lg font-bold uppercase tracking-widest text-accent">
            Peça o seu
          </span>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-foreground text-balance md:text-5xl">
            Solicite um orçamento
          </h2>
          <p className="mt-4 max-w-md font-sans text-lg leading-relaxed text-muted-foreground text-pretty">
            Preencha os dados abaixo e envie direto para o nosso WhatsApp. Respondemos rapidinho com
            valores, prazos e opções de personalização.
          </p>

          {/* Faixa CMYK decorativa */}
          <div className="mt-8 flex h-3 max-w-xs overflow-hidden rounded-full">
            <div className="flex-1 bg-cyan" />
            <div className="flex-1 bg-magenta" />
            <div className="flex-1 bg-yellow" />
            <div className="flex-1 bg-ink" />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-border bg-card p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClass}>
                Seu nome
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className={fieldClass}
                placeholder="Ex.: Maria Silva"
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClass}>
                Empresa (opcional)
              </label>
              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={fieldClass}
                placeholder="Nome da empresa"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="product" className={labelClass}>
                Produto
              </label>
              <select
                id="product"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                className={fieldClass}
              >
                {products.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="quantity" className={labelClass}>
                Quantidade
              </label>
              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={fieldClass}
              >
                {quantities.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="details" className={labelClass}>
              Detalhes do pedido
            </label>
            <textarea
              id="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
              className={`${fieldClass} resize-none`}
              placeholder="Conte sobre a personalização, cores, logo, prazo desejado..."
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-accent-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-5 w-5" />
            Enviar pelo WhatsApp
          </button>
          <p className="mt-3 text-center font-sans text-xs text-muted-foreground">
            O envio abre o WhatsApp com sua mensagem pronta.
          </p>
        </form>
      </div>
    </section>
  )
}
