"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Upload, X } from "lucide-react"
import { reportsStorage, type MedicalReport } from "@/lib/reports-storage"

interface ReportUploadProps {
  onUploadComplete?: () => void
}

export function ReportUpload({ onUploadComplete }: ReportUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [category, setCategory] = useState<MedicalReport["category"]>("other")
  const [notes, setNotes] = useState("")
  const [uploading, setUploading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Check file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB")
        return
      }
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    try {
      // Convert file to base64
      const reader = new FileReader()
      reader.onload = () => {
        const base64 = reader.result as string

        const report: MedicalReport = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type,
          size: file.size,
          uploadDate: new Date().toISOString(),
          fileData: base64,
          category,
          notes: notes.trim() || undefined,
        }

        reportsStorage.add(report)

        // Reset form
        setFile(null)
        setCategory("other")
        setNotes("")

        onUploadComplete?.()
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error("Upload error:", error)
      alert("Failed to upload report")
    } finally {
      setUploading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Medical Report</CardTitle>
        <CardDescription>
          Upload lab results, imaging reports, prescriptions, or other medical documents
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="file">Select File</Label>
          <div className="flex items-center gap-2">
            <Input
              id="file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={handleFileChange}
              className="flex-1"
            />
            {file && (
              <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          {file && (
            <p className="text-sm text-muted-foreground">
              {file.name} ({(file.size / 1024).toFixed(2)} KB)
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={category} onValueChange={(value) => setCategory(value as MedicalReport["category"])}>
            <SelectTrigger id="category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lab-result">Lab Result</SelectItem>
              <SelectItem value="imaging">Imaging Report</SelectItem>
              <SelectItem value="prescription">Prescription</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes (Optional)</Label>
          <Textarea
            id="notes"
            placeholder="Add any notes about this report..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
        </div>

        <Button onClick={handleUpload} disabled={!file || uploading} className="w-full">
          <Upload className="w-4 h-4 mr-2" />
          {uploading ? "Uploading..." : "Upload Report"}
        </Button>
      </CardContent>
    </Card>
  )
}
