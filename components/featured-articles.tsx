import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, AlertTriangle, BookOpen, TrendingUp } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export async function FeaturedArticles() {
  const supabase = await createClient()

  // Fetch featured articles from database
  const { data: articles } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      excerpt,
      category,
      tags,
      is_critical,
      read_time,
      published_at,
      profiles!articles_author_id_fkey(display_name)
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(6)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Threat-Alert":
        return <AlertTriangle className="h-4 w-4" />
      case "Tutorial":
        return <BookOpen className="h-4 w-4" />
      case "News":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Threat-Alert":
        return "destructive"
      case "Tutorial":
        return "secondary"
      case "News":
        return "default"
      default:
        return "default"
    }
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Latest Security Insights</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay ahead of emerging threats with our expert analysis and actionable security guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {articles?.map((article) => (
            <Card
              key={article.id}
              className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant={getCategoryColor(article.category) as any} className="flex items-center gap-1">
                    {getCategoryIcon(article.category)}
                    {article.category}
                  </Badge>
                  {article.is_critical && (
                    <Badge variant="destructive" className="animate-pulse">
                      Critical
                    </Badge>
                  )}
                </div>
                <h3 className="font-heading font-semibold text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>By {article.profiles?.display_name}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.read_time} min read
                  </div>
                </div>
                <Link href={`/articles/${article.slug}`}>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    Read Article
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/articles">
            <Button size="lg" variant="outline">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
