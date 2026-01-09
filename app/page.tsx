"use client"

export default function VRTourPage() {
  return (
    <div className="w-full h-screen bg-black">
      <iframe
        src="https://rrlbuildersanddevelopers.com/rrlvtour/"
        title="Palm Altezze VR Tour"
        className="w-full h-full border-0"
        allow="fullscreen; autoplay; xr-spatial-tracking"
      />
    </div>
  )
}