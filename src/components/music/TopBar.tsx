"use client"

import { ChevronLeft, ChevronRight, User, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function TopBar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/40 via-black/10 to-transparent backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-3">
        <Button 
          variant="ghost" 
          size="icon"
          className="rounded-full bg-white/10 hover:bg-white/20 text-white w-10 h-10 backdrop-blur-sm border border-white/20"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon"
          className="rounded-full bg-white/10 hover:bg-white/20 text-white w-10 h-10 backdrop-blur-sm border border-white/20"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-white/10 text-purple-200 hover:text-white w-10 h-10"
        >
          <Bell className="w-5 h-5" />
        </Button>
        <Link href="/plans">
          <Button 
            variant="outline"
            className="rounded-full border-white/30 hover:border-white hover:scale-105 transition-all font-bold px-6 h-10 bg-white/10 backdrop-blur-sm text-white"
          >
            Premium
          </Button>
        </Link>
        <Button 
          size="icon"
          className="rounded-full bg-gradient-to-br from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 w-10 h-10 shadow-lg shadow-pink-500/30"
        >
          <User className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
