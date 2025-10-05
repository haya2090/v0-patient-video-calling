import { type NextRequest, NextResponse } from "next/server"
import { findHospitals } from "@/lib/hospital-finder"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const lat = Number.parseFloat(body.lat || "0")
    const lon = Number.parseFloat(body.lon || "0")
    const distance = Number.parseFloat(body.distance || "5")
    const insurance = body.insurance || ""

    const result = findHospitals(lat, lon, distance, insurance)

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: "Failed to find hospitals" }, { status: 500 })
  }
}
