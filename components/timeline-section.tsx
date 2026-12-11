"use client"

import { ScrollReveal } from "./scroll-reveal"

const events = [
  {
    date: "January 25, 2004",
    title: "First Meeting",
    description: "Where it all began. A chance encounter that would change everything forever.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    date: "August 15, 2025",
    title: "Qira'at Al-Fatiha",
    description: "A blessed beginning. With prayers and blessings, two families became one.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    ),
  },
  {
    date: "March 25, 2026",
    title: "Katb Ketab & Engagement",
    description: "The day we say yes. A celebration of love, commitment, and a beautiful future ahead.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
]

export function TimelineSection() {
  return (
    <section className="px-6 py-24">
      <ScrollReveal>
        <div className="mb-16 text-center">
          <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground uppercase">
            Our Journey
          </p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
            Timeline
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-light" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="h-px w-8 bg-gold-light" />
          </div>
        </div>
      </ScrollReveal>

      <div className="relative mx-auto max-w-md">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 h-full w-px bg-gold-light" aria-hidden="true" />

        <div className="flex flex-col gap-12">
          {events.map((event, index) => (
            <ScrollReveal key={event.title} delay={index * 200}>
              <div className="relative flex gap-6 pl-0">
                {/* Icon circle */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-card text-gold">
                  {event.icon}
                </div>

                {/* Content */}
                <div className="pt-1">
                  <p className="mb-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    {event.date}
                  </p>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {event.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
