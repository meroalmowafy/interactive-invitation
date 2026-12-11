"use client"

import { useMusicPlayer } from "@/components/music-provider"

export function MusicToggle() {
  const { isPlaying, toggle } = useMusicPlayer()

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? "Pause music" : "Play music"}
      className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-card/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-gold hover:shadow-xl"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`text-gold-dark transition-all ${isPlaying ? "animate-[spin-slow_3s_linear_infinite]" : ""}`}
      >
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
      </svg>
    </button>
  )
}
