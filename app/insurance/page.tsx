import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Check, FileText, Phone } from "lucide-react"

const insurancePlans = [
  {
    name: "Basic Care",
    price: "$99",
    period: "per month",
    features: ["Primary care visits", "Preventive care", "Generic medications", "Emergency care"],
    popular: false,
  },
  {
    name: "Complete Care",
    price: "$199",
    period: "per month",
    features: [
      "All Basic Care features",
      "Specialist visits",
      "Brand-name medications",
      "Mental health services",
      "Telemedicine access",
    ],
    popular: true,
  },
  {
    name: "Premium Care",
    price: "$299",
    period: "per month",
    features: [
      "All Complete Care features",
      "Dental coverage",
      "Vision coverage",
      "Alternative medicine",
      "International coverage",
      "24/7 concierge service",
    ],
    popular: false,
  },
]

export default function Insurance() {
  return (
    <div className="container py-8 space-y-8">
      <section className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto">
          <Shield className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-balance">Health Insurance Plans</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Choose the coverage that fits your healthcare needs and budget
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insurancePlans.map((plan) => (
          <Card key={plan.name} className={plan.popular ? "border-primary shadow-lg" : ""}>
            <CardHeader>
              {plan.popular && <Badge className="w-fit mb-2">Most Popular</Badge>}
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground"> {plan.period}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                Select Plan
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <FileText className="w-10 h-10 text-primary mb-2" />
            <CardTitle>Claims & Documents</CardTitle>
            <CardDescription>Access your insurance documents and submit claims</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Documents</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Phone className="w-10 h-10 text-primary mb-2" />
            <CardTitle>Need Help?</CardTitle>
            <CardDescription>Our insurance specialists are here to assist you</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-transparent" variant="outline">
              Contact Support
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
