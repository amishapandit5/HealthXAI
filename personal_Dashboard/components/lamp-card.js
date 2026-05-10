"use client"

import { useState } from "react"
import Link from "next/link"
import { Lightbulb } from "lucide-react"

export default function LampCard() {
  const [isOn, setIsOn] = useState(true)
  const [brightness, setBrightness] = useState(65)

  return (
    <div className="bg-[#A9ACB6] rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-medium text-lg text-white">Smart Lamp</h3>
            <p className="text-gray-600 text-sm">Living Room</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={isOn} onChange={() => setIsOn(!isOn)} />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-black after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-white"></div>
          </label>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-3 mb-2">
            <Lightbulb className={`w-5 h-5 ${isOn ? "text-black" : "text-gray-400"}`} />
            <span className="text-sm font-medium">{brightness}%</span>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={brightness}
            onChange={(e) => setBrightness(Number.parseInt(e.target.value))}
            disabled={!isOn}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black disabled:opacity-50 disabled:cursor-not-allowed"
          />

          <div className="flex justify-between text-xs text-gray-950 mt-1">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <Link href="/lamp" className="text-black text-sm font-medium hover:text-amber-600">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
