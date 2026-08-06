import Image from "next/image"
import { PHONE_DISPLAY, CITY } from "@/lib/contact"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center md:flex-row md:justify-between md:px-6 md:text-left">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-folhinhas.jpg"
            alt="Logo da gráfica Folhinhas.com"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full"
          />
          <div>
            <p className="font-display text-xl font-extrabold uppercase leading-none tracking-tight text-foreground">
              Folhinhas<span className="text-accent">.com</span>
            </p>
            <p className="font-sans text-sm text-muted-foreground">Gráfica de calendários — {CITY}</p>
          </div>
        </div>

        <p className="font-sans text-sm text-muted-foreground">
          {PHONE_DISPLAY} · © {new Date().getFullYear()} Folhinhas.com
        </p>
      </div>
    </footer>
  )
}
