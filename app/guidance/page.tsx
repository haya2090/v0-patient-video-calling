import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, Heart, Brain, Activity, Pill } from "lucide-react"

const guidanceCategories = [
  {
    icon: Heart,
    title: "Heart Health",
    description: "Tips for maintaining cardiovascular wellness",
    articles: 24,
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    description: "Strategies for emotional and mental health",
    articles: 18,
  },
  {
    icon: Activity,
    title: "Exercise & Fitness",
    description: "Workout plans and physical activity guides",
    articles: 32,
  },
  {
    icon: Pill,
    title: "Medication Management",
    description: "Understanding and managing your medications",
    articles: 15,
  },
]

const popularGuides = [
  "Managing Diabetes: A Complete Guide",
  "Understanding Blood Pressure Readings",
  "Healthy Eating for Heart Disease",
  "Coping with Chronic Pain",
  "Sleep Hygiene Best Practices",
  "Stress Management Techniques",
]

export default function Guidance() {
  return (
    <div className="container py-8 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Health Guidance</h1>
            <p className="text-muted-foreground">Expert advice and resources for better health</p>
          </div>
        </div>
      </section>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search health topics..." className="pl-10" />
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guidanceCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.title} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Icon className="w-10 h-10 text-primary mb-2" />
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription className="text-pretty">{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{category.articles} articles</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Featured Guide</CardTitle>
              <CardDescription>Comprehensive guide to managing chronic conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-balance">
                  Living Well with Chronic Illness: A Patient's Guide
                </h3>
                <p className="text-muted-foreground text-pretty">
                  Learn practical strategies for managing chronic conditions, maintaining quality of life, and working
                  effectively with your healthcare team.
                </p>
              </div>
              <Button>Read Full Guide</Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Popular Guides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {popularGuides.map((guide) => (
                <Button key={guide} variant="ghost" className="w-full justify-start h-auto py-3 text-left">
                  <span className="text-pretty">{guide}</span>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
