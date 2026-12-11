"use client"

import { ScrollReveal } from "./scroll-reveal"

export function FooterSection() {
  return (
    <footer className="px-6 py-20 text-center">
      <ScrollReveal>
        <div className="mx-auto max-w-md">
          {/* Quran verse - Ar-Rum 30:21 */}
          <p className="mb-2 text-lg leading-relaxed text-foreground" dir="rtl" lang="ar">
            {'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ'}
          </p>
          <p className="mb-8 text-xs tracking-[0.15em] text-muted-foreground">
            — Quran 30:21
          </p>

          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gold-light" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="h-px w-12 bg-gold-light" />
          </div>

          <h3
            className="mb-6 text-4xl text-gold-dark"
            style={{ fontFamily: "var(--font-great-vibes)" }}
          >
            Abdallah & Arwa
          </h3>

          <p className="text-xs tracking-wide text-muted-foreground">
            {'Made with ❤️ and lots of love'}
          </p>
        </div>
      </ScrollReveal>
    </footer>
  )
}
