"use client"

import { createContext, useContext, useState, useRef, ReactNode, useEffect } from "react"

interface Song {
  id: number
  title: string
  artist: string
  image: string
  audioUrl?: string
  duration?: number
}

interface MusicContextType {
  currentSong: Song | null
  isPlaying: boolean
  volume: number
  progress: number
  duration: number
  playlist: Song[]
  play: (song: Song) => void
  pause: () => void
  togglePlay: () => void
  next: () => void
  previous: () => void
  setVolume: (volume: number) => void
  setProgress: (progress: number) => void
  setPlaylist: (songs: Song[]) => void
}

const MusicContext = createContext<MusicContextType | undefined>(undefined)

export function MusicProvider({ children }: { children: ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(70)
  const [progress, setProgressState] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playlist, setPlaylist] = useState<Song[]>([])
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Inicializar audio element
  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.volume = volume / 100

    const audio = audioRef.current

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgressState((audio.currentTime / audio.duration) * 100)
      }
    }

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      next()
    }

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("ended", handleEnded)
      audio.pause()
    }
  }, [])

  const play = (song: Song) => {
    if (!audioRef.current) return

    // Se for a mesma música, apenas retoma
    if (currentSong?.id === song.id) {
      audioRef.current.play()
      setIsPlaying(true)
      return
    }

    // Nova música
    setCurrentSong(song)
    
    // URL de áudio de demonstração (você pode substituir por URLs reais)
    const demoAudioUrl = song.audioUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    
    audioRef.current.src = demoAudioUrl
    audioRef.current.play()
    setIsPlaying(true)
  }

  const pause = () => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setIsPlaying(false)
  }

  const togglePlay = () => {
    if (isPlaying) {
      pause()
    } else if (currentSong) {
      play(currentSong)
    }
  }

  const next = () => {
    if (!currentSong || playlist.length === 0) return
    
    const currentIndex = playlist.findIndex(s => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % playlist.length
    play(playlist[nextIndex])
  }

  const previous = () => {
    if (!currentSong || playlist.length === 0) return
    
    const currentIndex = playlist.findIndex(s => s.id === currentSong.id)
    const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1
    play(playlist[prevIndex])
  }

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100
    }
  }

  const setProgress = (newProgress: number) => {
    if (!audioRef.current || !audioRef.current.duration) return
    
    const newTime = (newProgress / 100) * audioRef.current.duration
    audioRef.current.currentTime = newTime
    setProgressState(newProgress)
  }

  return (
    <MusicContext.Provider
      value={{
        currentSong,
        isPlaying,
        volume,
        progress,
        duration,
        playlist,
        play,
        pause,
        togglePlay,
        next,
        previous,
        setVolume,
        setProgress,
        setPlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (context === undefined) {
    throw new Error("useMusic must be used within a MusicProvider")
  }
  return context
}
