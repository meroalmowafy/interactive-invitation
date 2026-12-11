"use client"

import { createContext, useContext, useRef, useState, useCallback, type ReactNode } from "react"

interface MusicContextType {
  isPlaying: boolean
  toggle: () => void
  play: () => void
}

const MusicContext = createContext<MusicContextType>({
  isPlaying: false,
  toggle: () => { },
  play: () => { },
})

export function useMusicPlayer() {
  return useContext(MusicContext)
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const play = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/perfect.mp3")
      audioRef.current.loop = true
      audioRef.current.volume = 0.4
    }
    audioRef.current.play().then(() => {
      setIsPlaying(true)
    }).catch(() => {
      // Browser may block autoplay; user can use the toggle button
    })
  }, [])

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      play()
      return
    }
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => { })
    }
  }, [isPlaying, play])

  return (
    <MusicContext value={{ isPlaying, toggle, play }}>
      {children}
    </MusicContext>
  )
}
