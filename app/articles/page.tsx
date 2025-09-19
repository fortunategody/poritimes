import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Clock, AlertTriangle, BookOpen, TrendingUp, Search } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { ArticleFilters } from "@/components/article-filters"

interface SearchParams {
  category?: string
  search?: string
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const supabase = await createClient()

  // Build query based on filters
  let query = supabase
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
      views,
      profiles!articles_author_id_fkey(display_name, avatar_url)
    `)
    .eq("status", "published")
    .order("published_at", { ascending: false })

  // Apply category filter
  if (params.category && params.category !== "all") {
    query = query.eq("category", params.category)
  }

  // Apply search filter
  if (params.search) {
    query = query.or(`title.ilike.%${params.search}%,excerpt.ilike.%${params.search}%`)
  }

  const { data: articles } = await query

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Header */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Security Articles</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Expert insights, threat analysis, and practical guidance to keep you secure in the digital world.
              </p>

              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search articles..." className="pl-10" defaultValue={params.search || ""} />
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Articles */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="lg:w-64 flex-shrink-0">
                <ArticleFilters currentCategory={params.category} />
              </aside>

              {/* Articles Grid */}
              <div className="flex-1">
                {articles && articles.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <p className="text-muted-foreground">
                        {articles.length} article{articles.length !== 1 ? "s" : ""} found
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {articles.map((article) => (
                        <Card
                          key={article.id}
                          className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur"
                        >
                          <CardHeader className="pb-4">
                            <div className="flex items-center justify-between mb-3">
                              <Badge
                                variant={getCategoryColor(article.category) as any}
                                className="flex items-center gap-1"
                              >
                                {getCategoryIcon(article.category)}
                                {article.category}
                              </Badge>
                              {article.is_critical && (
                                <Badge variant="destructive" className="animate-pulse">
                                  Critical
                                </Badge>
                              )}
                            </div>
                            <h2 className="font-heading font-semibold text-xl group-hover:text-primary transition-colors line-clamp-2">
                              {article.title}
                            </h2>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">{article.excerpt}</p>
                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                              <div className="flex items-center gap-4">
                                <span>By {article.profiles?.display_name}</span>
                                <div className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  {article.read_time} min
                                </div>
                              </div>
                              <span>{formatDate(article.published_at)}</span>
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
                  </>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-heading font-semibold text-xl mb-2">No articles found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
