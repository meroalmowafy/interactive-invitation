"use client"

import { ScrollReveal } from "./scroll-reveal"

export function AnnouncementSection() {
  return (
    <section id="announcement" className="px-6 py-24 text-center">
      <ScrollReveal>
        <p className="mb-6 text-xs font-medium tracking-[0.35em] text-muted-foreground uppercase">
          Together with their families
        </p>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <h2
          className="mb-2 text-5xl text-gold-dark md:text-7xl"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          Abdallah
        </h2>
        <p className="mb-2 text-xl font-light tracking-widest text-muted-foreground">&</p>
        <h2
          className="mb-8 text-5xl text-gold-dark md:text-7xl"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          Arwa
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={400}>
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-gold-light" />
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="h-px w-16 bg-gold-light" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={500}>
        <p className="mb-3 text-xl font-semibold tracking-wide text-foreground md:text-2xl">
          Are getting engaged !
        </p>
      </ScrollReveal>

      <ScrollReveal delay={600}>
        <div className="mt-8 space-y-2">
          <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
            Wednesday
          </p>
          <p className="text-2xl font-semibold text-gold-dark md:text-3xl">
            March 25th, 2026
          </p>
          <p className="mt-4 text-sm tracking-[0.15em] text-muted-foreground">
            Grand Mosque, Madinaty, New Cairo
          </p>
        </div>
      </ScrollReveal>
    </section>
  )
}
