import { Printer, Truck, BadgePercent, Palette } from "lucide-react"

const features = [
  {
    icon: Printer,
    title: "Impressão CMYK",
    text: "Cores vivas e fiéis com padrão gráfico profissional em todos os produtos.",
  },
  {
    icon: Palette,
    title: "Personalização total",
    text: "Sua logomarca, cores e dados de contato impressos do jeito que a sua empresa precisa.",
  },
  {
    icon: BadgePercent,
    title: "Preço de fábrica",
    text: "Produção própria em Santo André, sem intermediários — melhor custo para grandes tiragens.",
  },
  {
    icon: Truck,
    title: "Prazo e entrega",
    text: "Prazos combinados na hora do orçamento e envio para todo o Brasil.",
  },
]

export function Features() {
  return (
    <section className="border-b border-border bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-lg border border-border bg-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10">
                <f.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
