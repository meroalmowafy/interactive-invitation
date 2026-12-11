"use client"

import { ScrollReveal } from "./scroll-reveal"

const details = [
  {
    title: "Date",
    value: "March 25, 2026",
    subtitle: "Wednesday",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "Time",
    value: "1:00 PM",
    subtitle: "After Duhr prayer",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "Venue",
    value: "Grand Mosque",
    subtitle: "Madinaty, New Cairo",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
]

export function EventDetailsSection() {
  return (
    <section className="bg-cream-dark px-6 py-24">
      <ScrollReveal>
        <div className="mb-16 text-center">
          <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground uppercase">
            Save the Date
          </p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
            Event Details
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-light" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="h-px w-8 bg-gold-light" />
          </div>
        </div>
      </ScrollReveal>

      <div className="mx-auto flex max-w-md flex-col gap-4">
        {details.map((detail, index) => (
          <ScrollReveal key={detail.title} delay={index * 150}>
            <div className="flex items-center gap-5 rounded-lg border border-gold/20 bg-card p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                {detail.icon}
              </div>
              <div className="text-left">
                <p className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                  {detail.title}
                </p>
                <p className="text-lg font-semibold text-foreground">
                  {detail.value}
                </p>
                <p className="text-xs text-muted-foreground">{detail.subtitle}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
