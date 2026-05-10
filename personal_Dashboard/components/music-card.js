"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, Pause, SkipBack, SkipForward } from "lucide-react"

export default function MusicCard() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(35)

  return (
    <Link href="/music" className="block">
      <div className="bg-[#E7E6E9] rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-slate-950 overflow-hidden flex-shrink-0">
              <img src="https://consequence.net/wp-content/uploads/2011/10/m83.jpg" alt="Album Cover" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-lg text-gray-900 truncate">Midnight City</h3>
              <p className="text-gray-500 text-sm truncate">M83 - Hurry Up, We're Dreaming</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="relative w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-black rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1:24</span>
              <span>4:03</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 mt-4">
            <button className="text-gray-500 hover:text-gray-900">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              className="w-10 h-10 rounded-full bg-[#111523] text-white flex items-center justify-center hover:bg-gray-950"
              onClick={(e) => {
                e.preventDefault()
                setIsPlaying(!isPlaying)
              }}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button className="text-gray-500 hover:text-gray-900">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
