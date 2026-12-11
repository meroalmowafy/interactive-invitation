"use client"

import { ScrollReveal } from "./scroll-reveal"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"

const images = [
  {
    src: "/images/gallery-1.jpg",
    caption: "Where it all began - a friendship that blossomed into forever",
  },
  {
    src: "/images/gallery-2.jpg",
    caption: "Blessed beginnings - Qira'at Al-Fatiha",
  },
  {
    src: "/images/gallery-3.jpg",
    caption: "Together is our favorite place to be",
  },
  {
    src: "/images/gallery-4.jpg",
    caption: "Side by side, ready for forever",
  },
]

export function GallerySection() {
  return (
    <section className="bg-cream-dark px-6 py-24">
      <ScrollReveal>
        <div className="mb-16 text-center">
          <p className="mb-2 text-xs tracking-[0.35em] text-muted-foreground uppercase">
            Captured Moments
          </p>
          <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
            Gallery
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold-light" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="h-px w-8 bg-gold-light" />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div className="mx-auto max-w-sm md:max-w-lg">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="flex flex-col items-center">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
                      <Image
                        src={image.src}
                        alt={image.caption}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>
                    <p className="mt-4 text-center text-sm italic leading-relaxed text-muted-foreground">
                      {image.caption}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 border-gold/30 bg-card/80 text-gold hover:bg-gold hover:text-primary-foreground" />
            <CarouselNext className="right-2 border-gold/30 bg-card/80 text-gold hover:bg-gold hover:text-primary-foreground" />
          </Carousel>
        </div>
      </ScrollReveal>
    </section>
  )
}
