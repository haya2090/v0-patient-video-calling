"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { SignalingClient } from "@/lib/signaling-client"
import type { SignalingMessage } from "@/lib/signaling-store"

interface UseWebRTCProps {
  sessionId: string
  userId: string
  remotePeerId: string
}

type ConnectionState = "disconnected" | "connecting" | "connected" | "failed"

const ICE_SERVERS = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }],
}

export function useWebRTC({ sessionId, userId, remotePeerId }: UseWebRTCProps) {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)
  const [connectionState, setConnectionState] = useState<ConnectionState>("disconnected")

  const peerConnectionRef = useRef<RTCPeerConnection | null>(null)
  const signalingClientRef = useRef<SignalingClient | null>(null)
  const isInitiatorRef = useRef(false)

  // Initialize media stream
  const initializeMedia = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720 },
        audio: true,
      })
      setLocalStream(stream)
      return stream
    } catch (error) {
      console.error("[v0] Failed to get user media:", error)
      return null
    }
  }, [])

  // Create peer connection
  const createPeerConnection = useCallback(() => {
    const pc = new RTCPeerConnection(ICE_SERVERS)

    pc.onicecandidate = (event) => {
      if (event.candidate && signalingClientRef.current) {
        console.log("[v0] Sending ICE candidate")
        signalingClientRef.current.sendSignal({
          type: "ice-candidate",
          from: userId,
          to: remotePeerId,
          data: event.candidate,
        })
      }
    }

    pc.ontrack = (event) => {
      console.log("[v0] Received remote track")
      setRemoteStream(event.streams[0])
    }

    pc.onconnectionstatechange = () => {
      console.log("[v0] Connection state:", pc.connectionState)
      if (pc.connectionState === "connected") {
        setConnectionState("connected")
      } else if (pc.connectionState === "failed" || pc.connectionState === "disconnected") {
        setConnectionState("failed")
      } else if (pc.connectionState === "connecting") {
        setConnectionState("connecting")
      }
    }

    peerConnectionRef.current = pc
    return pc
  }, [userId, remotePeerId])

  // Handle signaling messages
  const handleSignalingMessage = useCallback(
    async (message: SignalingMessage) => {
      const pc = peerConnectionRef.current
      if (!pc) return

      console.log("[v0] Received signaling message:", message.type)

      try {
        switch (message.type) {
          case "offer":
            await pc.setRemoteDescription(new RTCSessionDescription(message.data))
            const answer = await pc.createAnswer()
            await pc.setLocalDescription(answer)
            signalingClientRef.current?.sendSignal({
              type: "answer",
              from: userId,
              to: remotePeerId,
              data: answer,
            })
            break

          case "answer":
            await pc.setRemoteDescription(new RTCSessionDescription(message.data))
            break

          case "ice-candidate":
            await pc.addIceCandidate(new RTCIceCandidate(message.data))
            break
        }
      } catch (error) {
        console.error("[v0] Error handling signaling message:", error)
      }
    },
    [userId, remotePeerId],
  )

  // Start call
  const startCall = useCallback(async () => {
    console.log("[v0] Starting call...")
    setConnectionState("connecting")

    // Initialize signaling
    const signalingClient = new SignalingClient(sessionId, userId)
    signalingClientRef.current = signalingClient

    // Determine if we're the initiator (lower user ID initiates)
    isInitiatorRef.current = userId < remotePeerId

    if (isInitiatorRef.current) {
      await signalingClient.createSession()
    } else {
      await signalingClient.joinSession()
    }

    // Get local media
    const stream = await initializeMedia()
    if (!stream) {
      setConnectionState("failed")
      return
    }

    // Create peer connection
    const pc = createPeerConnection()

    // Add local tracks to peer connection
    stream.getTracks().forEach((track) => {
      pc.addTrack(track, stream)
    })

    // Start polling for signaling messages
    signalingClient.startPolling(handleSignalingMessage)

    // If initiator, create and send offer
    if (isInitiatorRef.current) {
      console.log("[v0] Creating offer as initiator")
      const offer = await pc.createOffer()
      await pc.setLocalDescription(offer)
      await signalingClient.sendSignal({
        type: "offer",
        from: userId,
        to: remotePeerId,
        data: offer,
      })
    }
  }, [sessionId, userId, remotePeerId, initializeMedia, createPeerConnection, handleSignalingMessage])

  // Toggle audio
  const toggleAudio = useCallback(() => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
      }
    }
  }, [localStream])

  // Toggle video
  const toggleVideo = useCallback(() => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
      }
    }
  }, [localStream])

  // Share screen
  const shareScreen = useCallback(async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      })

      const pc = peerConnectionRef.current
      if (!pc) return false

      const videoTrack = screenStream.getVideoTracks()[0]
      const sender = pc.getSenders().find((s) => s.track?.kind === "video")

      if (sender) {
        await sender.replaceTrack(videoTrack)
      }

      videoTrack.onended = () => {
        stopScreenShare()
      }

      return true
    } catch (error) {
      console.error("[v0] Failed to share screen:", error)
      return false
    }
  }, [])

  // Stop screen share
  const stopScreenShare = useCallback(() => {
    if (localStream) {
      const pc = peerConnectionRef.current
      if (!pc) return

      const videoTrack = localStream.getVideoTracks()[0]
      const sender = pc.getSenders().find((s) => s.track?.kind === "video")

      if (sender && videoTrack) {
        sender.replaceTrack(videoTrack)
      }
    }
  }, [localStream])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop())
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close()
      }
      if (signalingClientRef.current) {
        signalingClientRef.current.leaveSession()
      }
    }
  }, [localStream])

  return {
    localStream,
    remoteStream,
    connectionState,
    startCall,
    toggleAudio,
    toggleVideo,
    shareScreen,
    stopScreenShare,
  }
}
