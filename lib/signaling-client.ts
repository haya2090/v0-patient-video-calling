"use client"

import type { SignalingMessage } from "./signaling-store"

export class SignalingClient {
  private sessionId: string
  private userId: string
  private pollInterval: NodeJS.Timeout | null = null
  private lastMessageTimestamp = 0
  private onMessageCallback: ((message: SignalingMessage) => void) | null = null

  constructor(sessionId: string, userId: string) {
    this.sessionId = sessionId
    this.userId = userId
  }

  async createSession(): Promise<boolean> {
    try {
      const response = await fetch("/api/signaling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          sessionId: this.sessionId,
          userId: this.userId,
        }),
      })
      const data = await response.json()
      return data.success
    } catch (error) {
      console.error("[v0] Failed to create session:", error)
      return false
    }
  }

  async joinSession(): Promise<boolean> {
    try {
      const response = await fetch("/api/signaling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "join",
          sessionId: this.sessionId,
          userId: this.userId,
        }),
      })
      const data = await response.json()
      return data.success
    } catch (error) {
      console.error("[v0] Failed to join session:", error)
      return false
    }
  }

  async sendSignal(message: Omit<SignalingMessage, "timestamp">): Promise<boolean> {
    try {
      const response = await fetch("/api/signaling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "signal",
          sessionId: this.sessionId,
          userId: this.userId,
          message,
        }),
      })
      const data = await response.json()
      return data.success
    } catch (error) {
      console.error("[v0] Failed to send signal:", error)
      return false
    }
  }

  startPolling(onMessage: (message: SignalingMessage) => void): void {
    this.onMessageCallback = onMessage
    this.poll()
    this.pollInterval = setInterval(() => this.poll(), 1000)
  }

  stopPolling(): void {
    if (this.pollInterval) {
      clearInterval(this.pollInterval)
      this.pollInterval = null
    }
  }

  private async poll(): Promise<void> {
    try {
      const response = await fetch(`/api/signaling?sessionId=${this.sessionId}&since=${this.lastMessageTimestamp}`)
      const data = await response.json()

      if (data.success && data.messages) {
        for (const message of data.messages) {
          if (message.to === this.userId && this.onMessageCallback) {
            this.onMessageCallback(message)
          }
          this.lastMessageTimestamp = Math.max(this.lastMessageTimestamp, message.timestamp)
        }
      }
    } catch (error) {
      console.error("[v0] Polling error:", error)
    }
  }

  async leaveSession(): Promise<void> {
    this.stopPolling()
    try {
      await fetch("/api/signaling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "leave",
          userId: this.userId,
        }),
      })
    } catch (error) {
      console.error("[v0] Failed to leave session:", error)
    }
  }
}
