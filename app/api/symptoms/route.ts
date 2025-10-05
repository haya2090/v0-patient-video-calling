import { type NextRequest, NextResponse } from "next/server"
import { checkSymptoms } from "@/lib/hospital-finder"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const symptoms = body.symptoms || ""

    const result = checkSymptoms(symptoms)

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: "Failed to process symptoms" }, { status: 500 })
  }
}
