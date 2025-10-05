import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"
import { PatientChatbot } from "@/components/patient-chatbot"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "HealthTracker - Multi-Disease Management Platform",
  description: "Comprehensive health management platform with disease tracking, video calling, and patient support",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <div className="min-h-screen flex flex-col bg-background">
          <main className="flex-1">
            <Suspense fallback={null}>{children}</Suspense>
          </main>
          <PatientChatbot />
        </div>
      </body>
    </html>
  )
}
