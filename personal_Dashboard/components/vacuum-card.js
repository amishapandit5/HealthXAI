"use client"

import Link from "next/link"
import { Battery, Filter, Clock, Maximize2 } from "lucide-react"

export default function VacuumCard() {
  return (
    <Link href="/vacuum" className="block">
      <div className="bg-[#E7E6E9] rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow">
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-medium text-lg text-gray-900">Robot Vacuum</h3>
              <p className="text-gray-500 text-sm">Cleaning completed</p>
            </div>
            <div className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">Online</div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Filter className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Filter</p>
                <p className="text-sm font-medium">Good</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Cleaning Time</p>
                <p className="text-sm font-medium">45 min</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Area Cleaned</p>
                <p className="text-sm font-medium">48 m²</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <Battery className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Battery</p>
                <p className="text-sm font-medium">85%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
