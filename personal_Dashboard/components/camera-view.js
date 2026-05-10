"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CameraView() {
  return (
    <Link href="/camera" className="block">
      <div className="bg-blue-700 rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-[300px]">
        <div className="relative">
          <div className="aspect-video bg-gray-200 relative overflow-hidden ">
            <img
              src="https://plus.unsplash.com/premium_photo-1661877303180-19a028c21048?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhdXRpZnVsJTIwcm9vbXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Living Room Camera"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <div className="bg-[#DCDCD1] backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                23°C
              </div>
              <div className="bg-[#DCDCD1] backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                45% Humidity
              </div>
              <div className="bg-[#DCDCD1] backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                1.2kW
              </div>
              <div className="bg-[#DCDCD1] backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                Battery 85%
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 flex justify-between items-center">
          <div>
            <h3 className="font-medium text-lg text-gray-900">Living Room Camera</h3>
            <p className="text-gray-500 text-sm">Live View</p>
          </div>
          <ArrowRight className="text-amber-500 w-5 h-5" />
        </div>
      </div>
    </Link>
  )
}
