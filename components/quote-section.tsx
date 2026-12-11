"use client"

import { ScrollReveal } from "./scroll-reveal"

export function QuoteSection() {
  return (
    <section className="bg-cream-dark px-8 py-20 text-center md:px-16">
      <ScrollReveal>
        <div className="mx-auto max-w-lg">
          <svg className="mx-auto mb-6 text-gold-light" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>
          <blockquote className="mb-6 text-lg leading-relaxed italic text-foreground md:text-xl">
            Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.
          </blockquote>
          <cite className="text-sm font-medium tracking-[0.2em] text-muted-foreground not-italic uppercase">
            — Lao Tzu
          </cite>
        </div>
      </ScrollReveal>
    </section>
  )
}
