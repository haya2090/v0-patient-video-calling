"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Trash2, Eye } from "lucide-react"
import { reportsStorage, type MedicalReport } from "@/lib/reports-storage"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface ReportsListProps {
  refreshTrigger?: number
}

export function ReportsList({ refreshTrigger }: ReportsListProps) {
  const [reports, setReports] = useState<MedicalReport[]>([])
  const [deleteId, setDeleteId] = useState<string | null>(null)

  useEffect(() => {
    loadReports()
  }, [refreshTrigger])

  const loadReports = () => {
    const allReports = reportsStorage.getAll()
    setReports(allReports.sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()))
  }

  const handleDownload = (report: MedicalReport) => {
    const link = document.createElement("a")
    link.href = report.fileData
    link.download = report.name
    link.click()
  }

  const handleView = (report: MedicalReport) => {
    window.open(report.fileData, "_blank")
  }

  const handleDelete = () => {
    if (deleteId) {
      reportsStorage.delete(deleteId)
      loadReports()
      setDeleteId(null)
    }
  }

  const getCategoryColor = (category?: MedicalReport["category"]) => {
    switch (category) {
      case "lab-result":
        return "bg-blue-500"
      case "imaging":
        return "bg-purple-500"
      case "prescription":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getCategoryLabel = (category?: MedicalReport["category"]) => {
    switch (category) {
      case "lab-result":
        return "Lab Result"
      case "imaging":
        return "Imaging"
      case "prescription":
        return "Prescription"
      default:
        return "Other"
    }
  }

  if (reports.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No reports uploaded yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{report.name}</CardTitle>
                  </div>
                  <CardDescription>
                    Uploaded on {new Date(report.uploadDate).toLocaleDateString()} at{" "}
                    {new Date(report.uploadDate).toLocaleTimeString()}
                  </CardDescription>
                </div>
                <Badge className={getCategoryColor(report.category)}>{getCategoryLabel(report.category)}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {report.notes && <p className="text-sm text-muted-foreground mb-4">{report.notes}</p>}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => handleView(report)}>
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDownload(report)}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDeleteId(report.id)}
                  className="ml-auto text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Report</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this report? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
