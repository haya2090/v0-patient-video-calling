import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Newspaper, Search, Clock, TrendingUp } from "lucide-react"

const newsArticles = [
  {
    id: 1,
    title: "Breakthrough in Diabetes Treatment Shows Promise",
    category: "Research",
    date: "2 hours ago",
    excerpt: "New study reveals innovative approach to managing blood sugar levels with fewer side effects.",
    trending: true,
  },
  {
    id: 2,
    title: "Mental Health Awareness: Breaking the Stigma",
    category: "Mental Health",
    date: "5 hours ago",
    excerpt: "Experts discuss the importance of open conversations about mental health in healthcare settings.",
    trending: false,
  },
  {
    id: 3,
    title: "Telemedicine Adoption Continues to Rise",
    category: "Technology",
    date: "1 day ago",
    excerpt: "Patient satisfaction with virtual healthcare visits reaches all-time high.",
    trending: true,
  },
  {
    id: 4,
    title: "Nutrition Guidelines Updated for Heart Health",
    category: "Nutrition",
    date: "2 days ago",
    excerpt: "New recommendations emphasize plant-based foods and reduced sodium intake.",
    trending: false,
  },
]

export default function HealthNews() {
  return (
    <div className="container py-8 space-y-8">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Newspaper className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Health News</h1>
            <p className="text-muted-foreground">Stay informed with the latest health updates</p>
          </div>
        </div>
      </section>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search health news..." className="pl-10" />
        </div>
        <Button variant="outline">Filter</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {newsArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{article.category}</Badge>
                      {article.trending && (
                        <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl text-balance">{article.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {article.date}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base text-pretty">{article.excerpt}</CardDescription>
                <Button variant="outline">Read More</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trending Topics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Diabetes Management", "Mental Health", "Telemedicine", "Heart Health", "Nutrition"].map((topic) => (
                <Button key={topic} variant="ghost" className="w-full justify-start">
                  #{topic}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Research", "Technology", "Nutrition", "Mental Health", "Prevention"].map((category) => (
                <Button key={category} variant="ghost" className="w-full justify-start">
                  {category}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
