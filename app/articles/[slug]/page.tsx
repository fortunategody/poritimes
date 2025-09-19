import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Clock, Calendar, Eye, Share2, Bookmark, AlertTriangle, BookOpen, TrendingUp, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { RelatedArticles } from "@/components/related-articles"

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch article by slug
  const { data: article } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      excerpt,
      content,
      category,
      tags,
      is_critical,
      read_time,
      published_at,
      views,
      profiles!articles_author_id_fkey(display_name, bio, avatar_url)
    `)
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (!article) {
    notFound()
  }

  // Update view count (in a real app, you'd want to track unique views)
  await supabase
    .from("articles")
    .update({ views: (article.views || 0) + 1 })
    .eq("id", article.id)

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
        {/* Article Header */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Back Button */}
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Articles
              </Link>

              {/* Category and Critical Badge */}
              <div className="flex items-center gap-3 mb-4">
                <Badge variant={getCategoryColor(article.category) as any} className="flex items-center gap-1">
                  {getCategoryIcon(article.category)}
                  {article.category}
                </Badge>
                {article.is_critical && (
                  <Badge variant="destructive" className="animate-pulse">
                    Critical Alert
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="font-heading font-bold text-3xl md:text-5xl mb-4 text-balance">{article.title}</h1>

              {/* Excerpt */}
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">{article.excerpt}</p>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-xs">
                    {article.profiles?.display_name?.charAt(0) || "A"}
                  </div>
                  <span>By {article.profiles?.display_name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(article.published_at)}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {article.read_time} min read
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {article.views || 0} views
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Content */}
                <article className="flex-1">
                  <div className="prose prose-lg max-w-none">
                    {/* Convert markdown-like content to HTML-like structure */}
                    {article.content.split("\n\n").map((paragraph, index) => {
                      if (paragraph.startsWith("# ")) {
                        return (
                          <h2
                            key={index}
                            className="font-heading font-bold text-2xl md:text-3xl mt-8 mb-4 text-foreground"
                          >
                            {paragraph.replace("# ", "")}
                          </h2>
                        )
                      }
                      if (paragraph.startsWith("## ")) {
                        return (
                          <h3
                            key={index}
                            className="font-heading font-semibold text-xl md:text-2xl mt-6 mb-3 text-foreground"
                          >
                            {paragraph.replace("## ", "")}
                          </h3>
                        )
                      }
                      if (paragraph.startsWith("- ")) {
                        const listItems = paragraph.split("\n").filter((item) => item.startsWith("- "))
                        return (
                          <ul key={index} className="list-disc list-inside space-y-2 my-4">
                            {listItems.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-muted-foreground leading-relaxed">
                                {item.replace("- ", "")}
                              </li>
                            ))}
                          </ul>
                        )
                      }
                      if (paragraph.match(/^\d+\./)) {
                        const listItems = paragraph.split("\n").filter((item) => item.match(/^\d+\./))
                        return (
                          <ol key={index} className="list-decimal list-inside space-y-2 my-4">
                            {listItems.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-muted-foreground leading-relaxed">
                                {item.replace(/^\d+\.\s/, "")}
                              </li>
                            ))}
                          </ol>
                        )
                      }
                      return (
                        <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      )
                    })}
                  </div>

                  {/* Tags */}
                  {article.tags && article.tags.length > 0 && (
                    <div className="mt-8 pt-8 border-t">
                      <h4 className="font-heading font-semibold mb-3">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {article.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </article>

                {/* Sidebar */}
                <aside className="lg:w-80 flex-shrink-0">
                  <div className="sticky top-8 space-y-6">
                    {/* Share Actions */}
                    <Card>
                      <CardContent className="p-4">
                        <h4 className="font-heading font-semibold mb-3">Share Article</h4>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                            <Bookmark className="h-4 w-4 mr-2" />
                            Save
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Author Info */}
                    <Card>
                      <CardContent className="p-4">
                        <h4 className="font-heading font-semibold mb-3">About the Author</h4>
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                            {article.profiles?.display_name?.charAt(0) || "A"}
                          </div>
                          <div>
                            <h5 className="font-semibold">{article.profiles?.display_name}</h5>
                            <p className="text-sm text-muted-foreground mt-1">
                              {article.profiles?.bio || "Cybersecurity expert and technical writer."}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <Separator />
        <RelatedArticles currentArticleId={article.id} category={article.category} />
      </main>
      <Footer />
    </div>
  )
}
