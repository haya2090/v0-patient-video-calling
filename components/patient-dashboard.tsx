"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Video, Users, Activity } from "lucide-react"
import { VideoCallInterface } from "./video-call-interface"

interface Patient {
  id: string
  name: string
  condition: string
  status: "available" | "in-call" | "offline"
}

// Mock patient data for demonstration
const mockPatients: Patient[] = [
  { id: "patient-1", name: "Sarah Johnson", condition: "Diabetes", status: "available" },
  { id: "patient-2", name: "Michael Chen", condition: "Hypertension", status: "available" },
  { id: "patient-3", name: "Emily Rodriguez", condition: "Asthma", status: "in-call" },
  { id: "patient-4", name: "David Kim", condition: "Arthritis", status: "available" },
  { id: "patient-5", name: "Lisa Anderson", condition: "Diabetes", status: "offline" },
]

export function PatientDashboard() {
  const [userName, setUserName] = useState("")
  const [userId, setUserId] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeCall, setActiveCall] = useState<{ sessionId: string; remotePeerId: string } | null>(null)

  const handleLogin = () => {
    if (userName.trim()) {
      const generatedId = `user-${Date.now()}`
      setUserId(generatedId)
      setIsLoggedIn(true)
    }
  }

  const handleStartCall = (patientId: string) => {
    const sessionId = `session-${Date.now()}`
    setActiveCall({ sessionId, remotePeerId: patientId })
  }

  const handleEndCall = () => {
    setActiveCall(null)
  }

  if (activeCall) {
    return (
      <VideoCallInterface
        sessionId={activeCall.sessionId}
        userId={userId}
        remotePeerId={activeCall.remotePeerId}
        onEndCall={handleEndCall}
      />
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-2">
              <Video className="w-8 h-8 text-purple-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-balance">Patient Video Connect</CardTitle>
            <CardDescription className="text-pretty">
              Connect with other patients for support and shared experiences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <Button
              onClick={handleLogin}
              className="w-full bg-purple-600 hover:bg-purple-700"
              disabled={!userName.trim()}
            >
              Join Platform
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Patient Connect</h1>
                <p className="text-sm text-gray-600">Welcome, {userName}</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
              <Activity className="w-3 h-3 mr-1" />
              Online
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-balance">Available Patients</h2>
          <p className="text-gray-600 text-pretty">
            Connect with other patients to share experiences and support each other
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPatients.map((patient) => (
            <Card key={patient.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      {patient.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{patient.name}</CardTitle>
                      <CardDescription>{patient.condition}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge
                    variant={patient.status === "available" ? "default" : "secondary"}
                    className={
                      patient.status === "available"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : patient.status === "in-call"
                          ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                          : "bg-gray-100 text-gray-800 border-gray-200"
                    }
                  >
                    {patient.status === "available"
                      ? "Available"
                      : patient.status === "in-call"
                        ? "In Call"
                        : "Offline"}
                  </Badge>
                  <Button
                    onClick={() => handleStartCall(patient.id)}
                    disabled={patient.status !== "available"}
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-purple-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" />
              Community Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-700">
            <p>• Be respectful and supportive of other patients</p>
            <p>• Share experiences, not medical advice</p>
            <p>• Maintain privacy and confidentiality</p>
            <p>• Report any inappropriate behavior</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
