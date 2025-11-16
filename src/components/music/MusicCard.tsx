"use client"

import { useMusic } from "@/contexts/MusicContext"
import { Play } from "lucide-react"

interface MusicCardProps {
  title: string
  artist: string
  image: string
  song?: {
    id: number
    title: string
    artist: string
    image: string
    audioUrl?: string
    duration?: number
  }
}

export function MusicCard({ title, artist, image, song }: MusicCardProps) {
  const { play, currentSong, isPlaying } = useMusic()

  const handlePlay = () => {
    if (song) {
      play(song)
    } else {
      // Criar objeto de música temporário se não fornecido
      play({
        id: Math.random(),
        title,
        artist,
        image,
        duration: 180 // 3 minutos padrão
      })
    }
  }

  const isCurrentSong = currentSong?.title === title && currentSong?.artist === artist
  const showPlayingAnimation = isCurrentSong && isPlaying

  return (
    <div 
      className="group relative bg-white/5 backdrop-blur-sm hover:bg-white/10 rounded-2xl p-4 transition-all duration-300 cursor-pointer border border-white/10 hover:border-white/20 hover:scale-[1.02]"
      onClick={handlePlay}
    >
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img 
          src={image} 
          alt={title}
          className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Play Button */}
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/50 hover:scale-110 transition-transform">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </button>
        </div>

        {/* Playing Animation */}
        {showPlayingAnimation && (
          <div className="absolute top-2 right-2">
            <div className="flex items-end gap-0.5 h-4">
              <div className="w-1 bg-pink-500 rounded-full animate-pulse" style={{ height: '40%', animationDelay: '0ms' }} />
              <div className="w-1 bg-pink-500 rounded-full animate-pulse" style={{ height: '100%', animationDelay: '150ms' }} />
              <div className="w-1 bg-pink-500 rounded-full animate-pulse" style={{ height: '60%', animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <h3 className="font-bold text-white truncate text-sm group-hover:text-pink-300 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-purple-200 truncate">
          {artist}
        </p>
      </div>
    </div>
  )
}
