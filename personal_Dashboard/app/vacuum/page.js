export default function VacuumPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Robot Vacuum</h1>
      <div className="bg-[#E7E6E9] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="font-medium text-xl text-gray-900">RoboClean X1</h2>
              <p className="text-gray-500">Last cleaning: Today, 10:45 AM</p>
            </div>
            <div className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">Online</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Filter</p>
              <p className="font-medium">Good</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Cleaning Time</p>
              <p className="font-medium">45 min</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Area Cleaned</p>
              <p className="font-medium">48 m²</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500 mb-1">Battery</p>
              <p className="font-medium">85%</p>
            </div>
          </div>

          <div className="aspect-square max-w-md mx-auto bg-gray-100 rounded-xl mb-8 relative">
            <img
              src="/placeholder.svg?height=400&width=400"
              alt="Cleaning Map"
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">Floor Plan Map</div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-amber-500 hover:bg-amber-600 text-white font-medium py-2.5 px-6 rounded-xl transition-colors">
              Start Cleaning
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-6 rounded-xl transition-colors">
              Return to Dock
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-6 rounded-xl transition-colors">
              Cleaning History
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
