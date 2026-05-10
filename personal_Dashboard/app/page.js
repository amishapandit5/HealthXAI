import CameraView from "@/components/camera-view"
import RoomsList from "@/components/rooms-list"
import VacuumCard from "@/components/vacuum-card"
import LampCard from "@/components/lamp-card"
import MusicCard from "@/components/music-card"

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <CameraView />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <VacuumCard />
          <LampCard />
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <RoomsList />
        <MusicCard />
      </div>
    </div>
  )
}
