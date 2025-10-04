// In-memory store for managing signaling messages and active sessions
export interface SignalingMessage {
  type: "offer" | "answer" | "ice-candidate" | "join" | "leave"
  from: string
  to: string
  data: any
  timestamp: number
}

export interface Session {
  id: string
  participants: string[]
  messages: SignalingMessage[]
  createdAt: number
}

class SignalingStore {
  private sessions: Map<string, Session> = new Map()
  private userSessions: Map<string, string> = new Map()

  createSession(sessionId: string, userId: string): Session {
    const session: Session = {
      id: sessionId,
      participants: [userId],
      messages: [],
      createdAt: Date.now(),
    }
    this.sessions.set(sessionId, session)
    this.userSessions.set(userId, sessionId)
    return session
  }

  joinSession(sessionId: string, userId: string): Session | null {
    const session = this.sessions.get(sessionId)
    if (!session) return null

    if (!session.participants.includes(userId)) {
      session.participants.push(userId)
      this.userSessions.set(userId, sessionId)
    }
    return session
  }

  leaveSession(userId: string): void {
    const sessionId = this.userSessions.get(userId)
    if (!sessionId) return

    const session = this.sessions.get(sessionId)
    if (session) {
      session.participants = session.participants.filter((id) => id !== userId)
      if (session.participants.length === 0) {
        this.sessions.delete(sessionId)
      }
    }
    this.userSessions.delete(userId)
  }

  addMessage(sessionId: string, message: SignalingMessage): void {
    const session = this.sessions.get(sessionId)
    if (session) {
      session.messages.push(message)
      // Keep only last 50 messages to prevent memory issues
      if (session.messages.length > 50) {
        session.messages = session.messages.slice(-50)
      }
    }
  }

  getMessages(sessionId: string, since: number): SignalingMessage[] {
    const session = this.sessions.get(sessionId)
    if (!session) return []
    return session.messages.filter((msg) => msg.timestamp > since)
  }

  getSession(sessionId: string): Session | null {
    return this.sessions.get(sessionId) || null
  }

  getUserSession(userId: string): Session | null {
    const sessionId = this.userSessions.get(userId)
    if (!sessionId) return null
    return this.sessions.get(sessionId) || null
  }

  cleanup(): void {
    const now = Date.now()
    const maxAge = 60 * 60 * 1000 // 1 hour

    for (const [sessionId, session] of this.sessions.entries()) {
      if (now - session.createdAt > maxAge) {
        for (const userId of session.participants) {
          this.userSessions.delete(userId)
        }
        this.sessions.delete(sessionId)
      }
    }
  }
}

export const signalingStore = new SignalingStore()

// Cleanup old sessions every 5 minutes
if (typeof setInterval !== "undefined") {
  setInterval(() => signalingStore.cleanup(), 5 * 60 * 1000)
}
