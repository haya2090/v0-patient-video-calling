"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Video, VideoOff, PhoneOff, Monitor, MonitorOff } from "lucide-react"
import { useWebRTC } from "@/hooks/use-webrtc"

interface VideoCallInterfaceProps {
  sessionId: string
  userId: string
  remotePeerId: string
  onEndCall: () => void
}

export function VideoCallInterface({ sessionId, userId, remotePeerId, onEndCall }: VideoCallInterfaceProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null)
  const remoteVideoRef = useRef<HTMLVideoElement>(null)

  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [isScreenSharing, setIsScreenSharing] = useState(false)

  const {
    localStream,
    remoteStream,
    connectionState,
    startCall,
    toggleAudio,
    toggleVideo,
    shareScreen,
    stopScreenShare,
  } = useWebRTC({
    sessionId,
    userId,
    remotePeerId,
  })

  useEffect(() => {
    if (localVideoRef.current && localStream) {
      localVideoRef.current.srcObject = localStream
    }
  }, [localStream])

  useEffect(() => {
    if (remoteVideoRef.current && remoteStream) {
      remoteVideoRef.current.srcObject = remoteStream
    }
  }, [remoteStream])

  useEffect(() => {
    startCall()
  }, [startCall])

  const handleToggleMute = () => {
    toggleAudio()
    setIsMuted(!isMuted)
  }

  const handleToggleVideo = () => {
    toggleVideo()
    setIsVideoOff(!isVideoOff)
  }

  const handleToggleScreenShare = async () => {
    if (isScreenSharing) {
      stopScreenShare()
      setIsScreenSharing(false)
    } else {
      const success = await shareScreen()
      setIsScreenSharing(success)
    }
  }

  const handleEndCall = () => {
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop())
    }
    onEndCall()
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold">Video Call</h1>
              <p className="text-sm text-gray-400">Session: {sessionId.slice(0, 12)}...</p>
            </div>
          </div>
          <Badge
            variant="secondary"
            className={
              connectionState === "connected"
                ? "bg-green-900 text-green-200 border-green-700"
                : connectionState === "connecting"
                  ? "bg-yellow-900 text-yellow-200 border-yellow-700"
                  : "bg-red-900 text-red-200 border-red-700"
            }
          >
            {connectionState === "connected"
              ? "Connected"
              : connectionState === "connecting"
                ? "Connecting..."
                : "Disconnected"}
          </Badge>
        </div>
      </header>

      {/* Video Grid */}
      <main className="flex-1 p-6 flex items-center justify-center">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Remote Video */}
          <Card className="relative aspect-video bg-gray-800 border-gray-700 overflow-hidden">
            <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
            {!remoteStream && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-3xl font-bold">P</span>
                  </div>
                  <p className="text-gray-400">Waiting for remote peer...</p>
                </div>
              </div>
            )}
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-gray-900/80 text-white border-gray-700">Remote Peer</Badge>
            </div>
          </Card>

          {/* Local Video */}
          <Card className="relative aspect-video bg-gray-800 border-gray-700 overflow-hidden">
            <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            {isVideoOff && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-3xl font-bold">Y</span>
                  </div>
                  <p className="text-gray-400">Camera Off</p>
                </div>
              </div>
            )}
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-gray-900/80 text-white border-gray-700">You</Badge>
            </div>
          </Card>
        </div>
      </main>

      {/* Controls */}
      <footer className="bg-gray-800 border-t border-gray-700 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
          <Button
            onClick={handleToggleMute}
            size="lg"
            variant={isMuted ? "destructive" : "secondary"}
            className={isMuted ? "bg-red-600 hover:bg-red-700" : "bg-gray-700 hover:bg-gray-600 text-white"}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>

          <Button
            onClick={handleToggleVideo}
            size="lg"
            variant={isVideoOff ? "destructive" : "secondary"}
            className={isVideoOff ? "bg-red-600 hover:bg-red-700" : "bg-gray-700 hover:bg-gray-600 text-white"}
          >
            {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </Button>

          <Button
            onClick={handleToggleScreenShare}
            size="lg"
            variant="secondary"
            className={
              isScreenSharing
                ? "bg-purple-600 hover:bg-purple-700 text-white"
                : "bg-gray-700 hover:bg-gray-600 text-white"
            }
          >
            {isScreenSharing ? <MonitorOff className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
          </Button>

          <div className="w-px h-12 bg-gray-700 mx-2" />

          <Button onClick={handleEndCall} size="lg" className="bg-red-600 hover:bg-red-700 text-white">
            <PhoneOff className="w-5 h-5 mr-2" />
            End Call
          </Button>
        </div>
      </footer>
    </div>
  )
}
