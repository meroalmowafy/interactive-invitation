"use client"

import { useState, useEffect } from "react"
import { useMusicPlayer } from "@/components/music-provider"

export function HeroSection() {
  const [isOpen, setIsOpen] = useState(false)
  const { play } = useMusicPlayer()

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const scrollToAnnouncement = () => {
    play()
    document.getElementById("announcement")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className={`transition-all duration-1500 ease-out ${isOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gold-light" />
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gold">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
          </svg>
          <span className="h-px w-12 bg-gold-light" />
        </div>
        <p className="mb-4 text-sm font-medium tracking-[0.35em] text-muted-foreground uppercase">
          You are cordially invited
        </p>
      </div>

      <div
        className={`transition-all duration-1500 ease-out delay-500 ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
      >
        <h1
          className="mb-2 text-6xl leading-tight text-gold-dark md:text-8xl"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          Abdallah
        </h1>
        <p className="mb-2 text-2xl font-light tracking-widest text-muted-foreground">&</p>
        <h1
          className="mb-8 text-6xl leading-tight text-gold-dark md:text-8xl"
          style={{ fontFamily: "var(--font-great-vibes)" }}
        >
          Arwa
        </h1>
      </div>

      <div className={`transition-all duration-1500 ease-out delay-1000 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
        <div className="mb-10 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gold-light" />
          <span className="text-xs tracking-[0.2em] text-muted-foreground">25 . 03 . 2026</span>
          <span className="h-px w-16 bg-gold-light" />
        </div>

        <button
          onClick={scrollToAnnouncement}
          className="group relative overflow-hidden border border-gold bg-transparent px-10 py-3 text-sm font-semibold tracking-[0.25em] text-gold-dark uppercase transition-all duration-500 hover:bg-gold hover:text-primary-foreground"
        >
          <span className="relative z-10">Open Invitation</span>
        </button>
      </div>

      <div className={`absolute bottom-8 transition-all duration-1000 delay-1500 ${isOpen ? "opacity-100" : "opacity-0"}`}>
        <div className="flex animate-bounce flex-col items-center gap-1 text-muted-foreground">
          <span className="text-xs tracking-widest">Scroll</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  )
}
