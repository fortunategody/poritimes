import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, AlertTriangle, BookOpen, TrendingUp } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

interface RelatedArticlesProps {
  currentArticleId: string
  category: string
}

export async function RelatedArticles({ currentArticleId, category }: RelatedArticlesProps) {
  const supabase = await createClient()

  // Fetch related articles from the same category
  const { data: articles } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      excerpt,
      category,
      is_critical,
      read_time,
      published_at,
      profiles!articles_author_id_fkey(display_name)
    `)
    .eq("status", "published")
    .eq("category", category)
    .neq("id", currentArticleId)
    .order("published_at", { ascending: false })
    .limit(3)

  if (!articles || articles.length === 0) {
    return null
  }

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
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Card key={article.id} className="group hover:shadow-lg transition-all duration-300">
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
                  <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 line-clamp-2 text-sm leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span>By {article.profiles?.display_name}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.read_time} min
                    </div>
                  </div>
                  <Link href={`/articles/${article.slug}`}>
                    <Button variant="ghost" size="sm" className="w-full">
                      Read Article
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
