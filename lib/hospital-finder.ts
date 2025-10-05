import { HOSPITAL_DATA, SYMPTOM_DB } from "./hospital-data"

export interface HospitalResult {
  name: string
  distance: number
  insurance: string
  specialties: string
  lat: number
  lon: number
}

// Haversine formula to calculate distance between two coordinates
export function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return Math.round(R * c * 100) / 100 // Round to 2 decimal places
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180)
}

export function findHospitals(
  userLat: number,
  userLon: number,
  maxDistanceKm: number,
  insurance?: string,
): HospitalResult[] {
  const results: HospitalResult[] = []

  for (const hospital of HOSPITAL_DATA) {
    const dist = getDistance(userLat, userLon, hospital.lat, hospital.lon)

    if (dist <= maxDistanceKm) {
      // Filter by insurance if provided
      if (insurance) {
        const hasInsurance = hospital.insurance_plans.some((plan) =>
          plan.toLowerCase().includes(insurance.toLowerCase()),
        )
        if (!hasInsurance) continue
      }

      results.push({
        name: hospital.name,
        distance: dist,
        insurance: hospital.insurance_plans.join(", "),
        specialties: hospital.specialties.join(", "),
        lat: hospital.lat,
        lon: hospital.lon,
      })
    }
  }

  // Sort by distance (closest first)
  return results.sort((a, b) => a.distance - b.distance)
}

export function checkSymptoms(symptomsStr: string): Record<string, string> {
  const inputSymptoms = new Set(
    symptomsStr
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length > 0),
  )

  const results: Record<string, string> = {}

  for (const [disease, symptoms] of Object.entries(SYMPTOM_DB)) {
    const matches = symptoms.filter((symptom) => inputSymptoms.has(symptom.toLowerCase())).length

    const percent = (matches / symptoms.length) * 100

    if (percent >= 50) {
      results[disease.charAt(0).toUpperCase() + disease.slice(1)] = `${Math.round(percent)}% symptom match`
    }
  }

  if (Object.keys(results).length === 0) {
    return { Note: "No matching diseases found. Please consult a doctor." }
  }

  return results
}
