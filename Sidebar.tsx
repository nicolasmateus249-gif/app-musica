"use client"

import { Home, Search, Library, Plus, Heart, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

export function Sidebar() {
  const playlists = [
    "Minhas Favoritas",
    "Rock Clássico",
    "Chill Vibes",
    "Workout Mix",
    "Descobertas da Semana",
    "Top Brasil",
    "Indie Favorites"
  ]

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Music className="w-8 h-8 text-[#1DB954]" />
          <span className="text-2xl font-bold">MusicApp</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 space-y-2">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base hover:text-white hover:bg-white/10 text-gray-300"
        >
          <Home className="w-6 h-6" />
          Início
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base hover:text-white hover:bg-white/10 text-gray-300"
        >
          <Search className="w-6 h-6" />
          Buscar
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base hover:text-white hover:bg-white/10 text-gray-300"
        >
          <Library className="w-6 h-6" />
          Sua Biblioteca
        </Button>
      </nav>

      {/* Playlists Section */}
      <div className="mt-6 px-3">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base hover:text-white hover:bg-white/10 text-gray-300"
        >
          <Plus className="w-6 h-6" />
          Criar Playlist
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base hover:text-white hover:bg-white/10 text-gray-300"
        >
          <Heart className="w-6 h-6 fill-[#1DB954] text-[#1DB954]" />
          Músicas Curtidas
        </Button>
      </div>

      {/* Playlists List */}
      <ScrollArea className="flex-1 px-3 mt-4">
        <div className="space-y-2">
          {playlists.map((playlist, index) => (
            <button
              key={index}
              className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded"
            >
              {playlist}
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
