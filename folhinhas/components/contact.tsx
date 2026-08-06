import { Phone, MapPin, MessageCircle, Clock } from "lucide-react"
import { PHONE_DISPLAY, WHATSAPP_URL, CITY } from "@/lib/contact"

export function Contact() {
  return (
    <section id="contato" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="overflow-hidden rounded-2xl border border-border bg-ink text-background">
          <div className="flex h-2 w-full">
            <div className="flex-1 bg-cyan" />
            <div className="flex-1 bg-magenta" />
            <div className="flex-1 bg-yellow" />
            <div className="flex-1 bg-background/20" />
          </div>

          <div className="grid gap-10 p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="font-display text-4xl font-extrabold uppercase leading-tight tracking-tight text-background text-balance md:text-5xl">
                Fale com a Folhinhas.com
              </h2>
              <p className="mt-4 max-w-md font-sans text-lg leading-relaxed text-background/70 text-pretty">
                Estamos em Santo André e atendemos empresas de todo o Brasil. Chame no WhatsApp e
                garanta seus calendários.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-accent-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-5 w-5" />
                Chamar no WhatsApp
              </a>
            </div>

            <div className="grid gap-5 self-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-background/10">
                  <Phone className="h-5 w-5 text-yellow" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-widest text-background/60">
                    Telefone / WhatsApp
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xl font-semibold text-background hover:text-yellow"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-background/10">
                  <MapPin className="h-5 w-5 text-cyan" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-widest text-background/60">
                    Localização
                  </p>
                  <p className="font-sans text-xl font-semibold text-background">{CITY}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-background/10">
                  <Clock className="h-5 w-5 text-magenta" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold uppercase tracking-widest text-background/60">
                    Atendimento
                  </p>
                  <p className="font-sans text-xl font-semibold text-background">
                    Segunda a sexta, 8h às 18h
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
