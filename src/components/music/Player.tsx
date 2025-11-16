"use client"

import { useMusic } from "@/contexts/MusicContext"
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, Maximize2, Mic2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

export function Player() {
  const { 
    currentSong, 
    isPlaying, 
    volume, 
    progress, 
    togglePlay, 
    next, 
    previous, 
    setVolume, 
    setProgress 
  } = useMusic()
  
  const [isLiked, setIsLiked] = useState(false)

  if (!currentSong) {
    return null
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const currentTime = (progress / 100) * (currentSong.duration || 0)
  const totalTime = currentSong.duration || 0

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-2xl border-t border-white/10 px-4 py-3 z-50">
      <div className="flex items-center justify-between gap-4">
        {/* Current Song Info */}
        <div className="flex items-center gap-4 w-1/4 min-w-[180px]">
          <div className="relative group">
            <img 
              src={currentSong.image} 
              alt={currentSong.title}
              className="w-14 h-14 rounded-xl object-cover shadow-lg"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
              <Maximize2 className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate hover:underline cursor-pointer">{currentSong.title}</p>
            <p className="text-xs text-purple-200 truncate hover:underline cursor-pointer">{currentSong.artist}</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-purple-200 hover:text-white"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-2xl">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-purple-200 hover:text-white w-8 h-8">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-purple-200 hover:text-white w-8 h-8"
              onClick={previous}
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button 
              size="icon"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:scale-110 transition-all shadow-lg shadow-pink-500/50"
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-white text-white" />
              ) : (
                <Play className="w-5 h-5 fill-white text-white ml-0.5" />
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-purple-200 hover:text-white w-8 h-8"
              onClick={next}
            >
              <SkipForward className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-purple-200 hover:text-white w-8 h-8">
              <Repeat className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-purple-200 w-10 text-right font-medium">
              {formatTime(currentTime)}
            </span>
            <div className="flex-1 group">
              <Slider 
                value={[progress]} 
                onValueChange={(value) => setProgress(value[0])}
                max={100} 
                step={0.1}
                className="cursor-pointer"
              />
            </div>
            <span className="text-xs text-purple-200 w-10 font-medium">
              {formatTime(totalTime)}
            </span>
          </div>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center gap-2 w-1/4 justify-end">
          <Button variant="ghost" size="icon" className="text-purple-200 hover:text-white w-8 h-8">
            <Mic2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-purple-200 hover:text-white w-8 h-8">
            <Maximize2 className="w-4 h-4" />
          </Button>
          <Volume2 className="w-4 h-4 text-purple-200" />
          <Slider 
            value={[volume]} 
            onValueChange={(value) => setVolume(value[0])}
            max={100} 
            step={1}
            className="w-24"
          />
        </div>
      </div>
    </div>
  )
}
