export interface MedicalReport {
  id: string
  name: string
  type: string
  size: number
  uploadDate: string
  fileData: string // base64 encoded file
  category?: "lab-result" | "imaging" | "prescription" | "other"
  notes?: string
}

export const reportsStorage = {
  getAll: (): MedicalReport[] => {
    if (typeof window === "undefined") return []
    const reports = localStorage.getItem("medical-reports")
    return reports ? JSON.parse(reports) : []
  },

  add: (report: MedicalReport): void => {
    const reports = reportsStorage.getAll()
    reports.push(report)
    localStorage.setItem("medical-reports", JSON.stringify(reports))
  },

  delete: (id: string): void => {
    const reports = reportsStorage.getAll()
    const filtered = reports.filter((r) => r.id !== id)
    localStorage.setItem("medical-reports", JSON.stringify(filtered))
  },

  get: (id: string): MedicalReport | undefined => {
    const reports = reportsStorage.getAll()
    return reports.find((r) => r.id === id)
  },
}
