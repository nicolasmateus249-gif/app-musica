"use client"

import { Home, Search, Library, Plus, Heart, Music, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"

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
    <div className="flex flex-col h-full bg-black/30 backdrop-blur-2xl text-white border-r border-white/10">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/50">
            <Music className="w-7 h-7 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">SoundWave</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="px-4 py-6 space-y-2">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base font-bold hover:text-white hover:bg-white/20 text-white rounded-2xl h-14 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-white/20"
        >
          <Home className="w-6 h-6" />
          Início
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base font-semibold hover:text-white hover:bg-white/20 text-purple-200 rounded-2xl h-14"
        >
          <Search className="w-6 h-6" />
          Buscar
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base font-semibold hover:text-white hover:bg-white/20 text-purple-200 rounded-2xl h-14"
        >
          <Library className="w-6 h-6" />
          Biblioteca
        </Button>
      </nav>

      {/* Playlists Section */}
      <div className="px-4 space-y-2">
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base font-semibold hover:text-white hover:bg-white/20 text-purple-200 rounded-2xl h-14"
        >
          <Plus className="w-6 h-6" />
          Nova Playlist
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start gap-4 text-base font-semibold hover:text-white hover:bg-white/20 text-purple-200 rounded-2xl h-14"
        >
          <Heart className="w-6 h-6 fill-pink-500 text-pink-500" />
          Favoritas
        </Button>
      </div>

      <div className="mx-4 my-4 h-px bg-white/10" />

      {/* Playlists List */}
      <ScrollArea className="flex-1 px-4">
        <div className="space-y-1 pb-4">
          {playlists.map((playlist, index) => (
            <button
              key={index}
              className="w-full text-left px-4 py-3 text-sm font-medium text-purple-200 hover:text-white transition-colors rounded-2xl hover:bg-white/10"
            >
              {playlist}
            </button>
          ))}
        </div>
      </ScrollArea>

      {/* Premium CTA */}
      <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white text-sm mb-1">Assine Premium</h3>
            <p className="text-xs text-purple-200">Ouça sem anúncios e com qualidade superior</p>
          </div>
        </div>
        <Link href="/plans">
          <Button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold rounded-xl">
            Ver Planos
          </Button>
        </Link>
      </div>
    </div>
  )
}
