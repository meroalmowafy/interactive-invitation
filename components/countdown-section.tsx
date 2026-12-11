"use client"

import { useEffect, useState } from "react"
import { ScrollReveal } from "./scroll-reveal"

const TARGET_DATE = new Date("2026-03-25T13:00:00+02:00").getTime()

function getTimeLeft() {
  const now = Date.now()
  const diff = TARGET_DATE - now

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function CountdownSection() {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    setMounted(true)
    setTime(getTimeLeft())
    const interval = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(interval)
  }, [])

  const blocks = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ]

  return (
    <section className="px-6 py-24 text-center">
      <ScrollReveal>
        <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground uppercase">
          Counting down to
        </p>
        <h2 className="mb-12 text-3xl font-semibold text-foreground md:text-4xl">
          The Big Day
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div className="mx-auto flex max-w-md justify-center gap-3 md:gap-5">
          {blocks.map((block) => (
            <div key={block.label} className="flex flex-col items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-gold/30 bg-card shadow-sm md:h-24 md:w-24">
                <span className="text-3xl font-bold tabular-nums text-gold-dark md:text-4xl">
                  {mounted ? String(block.value).padStart(2, "0") : "--"}
                </span>
              </div>
              <span className="mt-2 text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                {block.label}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  )
}
