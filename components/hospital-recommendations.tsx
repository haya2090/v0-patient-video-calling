import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Hospital, Doctor } from "@/lib/mumbai-healthcare"
import { MapPin, Phone, Star, User, Building2 } from "lucide-react"

interface HospitalRecommendationsProps {
  hospitals: Hospital[]
  doctors: Doctor[]
  detectedCondition?: string
}

export function HospitalRecommendations({ hospitals, doctors, detectedCondition }: HospitalRecommendationsProps) {
  return (
    <div className="space-y-6">
      {detectedCondition && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <p className="text-sm font-medium">
            Based on your symptoms/report analysis:{" "}
            <span className="text-primary font-semibold">{detectedCondition}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Here are recommended healthcare facilities and specialists in Mumbai
          </p>
        </div>
      )}

      {/* Hospitals */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          Recommended Hospitals in Mumbai
        </h3>
        <div className="grid gap-4">
          {hospitals.map((hospital) => (
            <Card key={hospital.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{hospital.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {hospital.location}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    <span className="text-sm font-semibold">{hospital.rating}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {hospital.specialties.map((specialty) => (
                    <Badge key={specialty} variant="secondary">
                      {specialty}
                    </Badge>
                  ))}
                  {hospital.emergency && <Badge variant="destructive">24/7 Emergency</Badge>}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {hospital.contact}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{hospital.address}</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Doctors */}
      {doctors.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Top Specialists
          </h3>
          <div className="grid gap-4">
            {doctors.map((doctor) => (
              <Card key={doctor.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-semibold">{doctor.name}</h4>
                      <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      <p className="text-xs text-muted-foreground">{doctor.hospital}</p>
                      <p className="text-xs text-muted-foreground">{doctor.experience} years experience</p>
                    </div>
                    <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-semibold">{doctor.rating}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4 bg-transparent">
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
