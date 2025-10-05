"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Activity, Upload, Brain, Loader2 } from "lucide-react"
import { HospitalRecommendations } from "@/components/hospital-recommendations"
import { getHospitalsBySpecialty, getDoctorsBySpecialty } from "@/lib/mumbai-healthcare"

export default function DiseaseDetection() {
  const [symptoms, setSymptoms] = useState("")
  const [duration, setDuration] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<{
    condition: string
    specialty: string
  } | null>(null)

  const handleAnalyzeSymptoms = async () => {
    if (!symptoms.trim()) return

    setIsAnalyzing(true)

    // Simulate AI analysis (in production, this would call an AI API)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simple keyword matching for demo (in production, use proper AI)
    let detectedCondition = "General Health Concern"
    let specialty = "General Medicine"

    const symptomsLower = symptoms.toLowerCase()
    if (symptomsLower.includes("chest pain") || symptomsLower.includes("heart")) {
      detectedCondition = "Possible Cardiac Issue"
      specialty = "Cardiology"
    } else if (symptomsLower.includes("headache") || symptomsLower.includes("migraine")) {
      detectedCondition = "Neurological Symptoms"
      specialty = "Neurology"
    } else if (symptomsLower.includes("stomach") || symptomsLower.includes("digestive")) {
      detectedCondition = "Digestive System Concern"
      specialty = "Gastroenterology"
    } else if (symptomsLower.includes("joint") || symptomsLower.includes("bone")) {
      detectedCondition = "Musculoskeletal Issue"
      specialty = "Orthopedics"
    }

    setAnalysisResult({ condition: detectedCondition, specialty })
    setIsAnalyzing(false)
  }

  return (
    <div className="container py-8 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Disease Detection</h1>
            <p className="text-muted-foreground">
              AI-powered health condition analysis with Mumbai hospital recommendations
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Symptom Analysis</CardTitle>
            <CardDescription>Describe your symptoms and get AI-powered insights</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms</Label>
              <Textarea
                id="symptoms"
                placeholder="Describe your symptoms in detail..."
                rows={6}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                placeholder="How long have you had these symptoms?"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <Button className="w-full" onClick={handleAnalyzeSymptoms} disabled={isAnalyzing || !symptoms.trim()}>
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4 mr-2" />
                  Analyze Symptoms
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Medical Image Analysis</CardTitle>
            <CardDescription>Upload medical images for AI analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-12 text-center space-y-4">
              <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
              <div>
                <p className="font-medium">Upload medical images</p>
                <p className="text-sm text-muted-foreground">Supports X-rays, MRI, CT scans</p>
              </div>
              <Button variant="outline">Choose Files</Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Note: This is for informational purposes only and does not replace professional medical advice.
            </p>
          </CardContent>
        </Card>
      </div>

      {analysisResult && (
        <HospitalRecommendations
          hospitals={getHospitalsBySpecialty(analysisResult.specialty)}
          doctors={getDoctorsBySpecialty(analysisResult.specialty)}
          detectedCondition={analysisResult.condition}
        />
      )}

      <Card>
        <CardHeader>
          <CardTitle>Common Conditions</CardTitle>
          <CardDescription>Quick access to information about common health conditions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Diabetes",
              "Hypertension",
              "Asthma",
              "Arthritis",
              "Heart Disease",
              "Allergies",
              "Migraine",
              "Anxiety",
            ].map((condition) => (
              <Button key={condition} variant="outline" className="h-auto py-4 bg-transparent">
                {condition}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
