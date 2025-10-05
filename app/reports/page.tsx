"use client"

import { useState } from "react"
import { ReportUpload } from "@/components/report-upload"
import { ReportsList } from "@/components/reports-list"
import { FileText } from "lucide-react"

export default function ReportsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleUploadComplete = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Medical Reports</h1>
            <p className="text-muted-foreground">Upload and manage your medical documents</p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <ReportUpload onUploadComplete={handleUploadComplete} />

      {/* Reports List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Your Reports</h2>
        <ReportsList refreshTrigger={refreshTrigger} />
      </div>
    </div>
  )
}
