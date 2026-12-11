"use client"

import Image from "next/image"
import { ScrollReveal } from "./scroll-reveal"

export function LocationQrSection() {
  return (
    <section className="px-6 py-24 bg-background">
      <ScrollReveal>
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground uppercase">
            Find Us
          </p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
            Location
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-light" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="h-px w-8 bg-gold-light" />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={150}>
        <div className="mx-auto flex max-w-xs flex-col items-center">
          <div className="rounded-xl border border-gold/20 bg-card p-5 shadow-sm">
            <Image
              src="/images/qr-code.jpg"
              alt="QR code linking to the event location"
              width={220}
              height={220}
              className="rounded-lg"
            />
          </div>
          <p
            className="mt-6 max-w-[280px] text-center text-base leading-relaxed text-muted-foreground italic"
            style={{ fontFamily: "var(--font-script)" }}
          >
            {"Scan for the location to find the spot where our 'forever' begins."}
          </p>
        </div>
      </ScrollReveal>
    </section>
  )
}
