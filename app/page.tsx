"use client"

import { FloatingHearts } from "@/components/floating-hearts"
import { HeroSection } from "@/components/hero-section"
import { AnnouncementSection } from "@/components/announcement-section"
import { QuoteSection } from "@/components/quote-section"
import { TimelineSection } from "@/components/timeline-section"
import { GallerySection } from "@/components/gallery-section"
import { CountdownSection } from "@/components/countdown-section"
import { EventDetailsSection } from "@/components/event-details-section"
import { LocationQrSection } from "@/components/location-qr-section"
import { FooterSection } from "@/components/footer-section"
import { MusicProvider } from "@/components/music-provider"
import { MusicToggle } from "@/components/music-toggle"

export default function WeddingInvitation() {
  return (
    <MusicProvider>
      <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <FloatingHearts />
        <div className="relative z-10">
          <HeroSection />
          <AnnouncementSection />
          <QuoteSection />
          <TimelineSection />
          <GallerySection />
          <CountdownSection />
          <EventDetailsSection />
          <LocationQrSection />
          <FooterSection />
        </div>
        <MusicToggle />
      </main>
    </MusicProvider>
  )
}
