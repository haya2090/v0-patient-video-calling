import { type NextRequest, NextResponse } from "next/server"
import { signalingStore, type SignalingMessage } from "@/lib/signaling-store"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, sessionId, userId, message } = body

    switch (action) {
      case "create":
        const newSession = signalingStore.createSession(sessionId, userId)
        return NextResponse.json({ success: true, session: newSession })

      case "join":
        const joinedSession = signalingStore.joinSession(sessionId, userId)
        if (!joinedSession) {
          return NextResponse.json({ success: false, error: "Session not found" }, { status: 404 })
        }
        return NextResponse.json({ success: true, session: joinedSession })

      case "leave":
        signalingStore.leaveSession(userId)
        return NextResponse.json({ success: true })

      case "signal":
        const signalingMessage: SignalingMessage = {
          ...message,
          timestamp: Date.now(),
        }
        signalingStore.addMessage(sessionId, signalingMessage)
        return NextResponse.json({ success: true })

      default:
        return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }
  } catch (error) {
    console.error("[v0] Signaling error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const sessionId = searchParams.get("sessionId")
    const since = Number.parseInt(searchParams.get("since") || "0")

    if (!sessionId) {
      return NextResponse.json({ success: false, error: "Session ID required" }, { status: 400 })
    }

    const messages = signalingStore.getMessages(sessionId, since)
    const session = signalingStore.getSession(sessionId)

    return NextResponse.json({
      success: true,
      messages,
      session,
    })
  } catch (error) {
    console.error("[v0] Signaling poll error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
