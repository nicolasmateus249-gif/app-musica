"use client"

import { Sidebar } from "@/components/music/Sidebar"
import { TopBar } from "@/components/music/TopBar"
import { MusicCard } from "@/components/music/MusicCard"
import { Player } from "@/components/music/Player"
import { ScrollArea } from "@/components/ui/scroll-area"
import { featuredPlaylists, recentlyPlayed, madeForYou } from "@/lib/mockData"
import { useMusic } from "@/contexts/MusicContext"
import { useEffect } from "react"

export default function Home() {
  const { setPlaylist } = useMusic()

  // Definir playlist ao carregar a página
  useEffect(() => {
    const allSongs = [...recentlyPlayed, ...featuredPlaylists, ...madeForYou].map(item => ({
      ...item,
      duration: 180 + Math.floor(Math.random() * 120) // 3-5 minutos
    }))
    setPlaylist(allSongs)
  }, [setPlaylist])

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 hidden md:block">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <ScrollArea className="flex-1 pb-32">
          <div className="px-8 py-8 space-y-12">
            {/* Hero Section */}
            <section>
              <div className="mb-8">
                <h1 className="text-6xl font-black mb-3 bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
                  Descubra Música
                </h1>
                <p className="text-purple-200 text-lg">Explore sons incríveis para cada momento</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentlyPlayed.slice(0, 6).map((song) => (
                  <div 
                    key={song.id}
                    className="flex items-center gap-4 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-2xl transition-all duration-300 cursor-pointer border border-white/20 hover:border-white/40 hover:scale-[1.02]"
                  >
                    <img 
                      src={song.image} 
                      alt={song.title}
                      className="w-24 h-24 rounded-l-2xl object-cover"
                    />
                    <div className="flex-1 min-w-0 pr-4">
                      <p className="font-bold truncate text-white text-lg">{song.title}</p>
                      <p className="text-sm text-purple-200 truncate">{song.artist}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Playlists */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-black text-white">Em Alta</h2>
                  <p className="text-base text-purple-200 mt-2">As playlists mais populares</p>
                </div>
                <button className="text-sm text-purple-200 hover:text-white font-bold transition-colors px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20">
                  Explorar
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {featuredPlaylists.map((playlist) => (
                  <MusicCard
                    key={playlist.id}
                    title={playlist.title}
                    artist={playlist.artist}
                    image={playlist.image}
                    song={{
                      ...playlist,
                      duration: 180 + Math.floor(Math.random() * 120)
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Made For You */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-black text-white">Recomendados</h2>
                  <p className="text-base text-purple-200 mt-2">Selecionados especialmente para você</p>
                </div>
                <button className="text-sm text-purple-200 hover:text-white font-bold transition-colors px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20">
                  Ver mais
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {madeForYou.map((playlist) => (
                  <MusicCard
                    key={playlist.id}
                    title={playlist.title}
                    artist={playlist.artist}
                    image={playlist.image}
                    song={{
                      ...playlist,
                      duration: 180 + Math.floor(Math.random() * 120)
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Recently Played */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-4xl font-black text-white">Histórico</h2>
                  <p className="text-base text-purple-200 mt-2">Continue ouvindo suas músicas</p>
                </div>
                <button className="text-sm text-purple-200 hover:text-white font-bold transition-colors px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20">
                  Ver tudo
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {recentlyPlayed.map((song) => (
                  <MusicCard
                    key={song.id}
                    title={song.title}
                    artist={song.artist}
                    image={song.image}
                    song={{
                      ...song,
                      duration: 180 + Math.floor(Math.random() * 120)
                    }}
                  />
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
      </main>

      {/* Player */}
      <Player />
    </div>
  )
}
