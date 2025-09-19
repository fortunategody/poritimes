import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Shield, TrendingUp, Settings } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch user enrollments
  const { data: enrollments } = await supabase
    .from("user_enrollments")
    .select(`
      id,
      progress,
      completed,
      enrolled_at,
      courses(
        id,
        title,
        slug,
        difficulty,
        category
      )
    `)
    .eq("user_id", user.id)
    .order("enrolled_at", { ascending: false })

  // Fetch bookmarked articles
  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select(`
      id,
      created_at,
      articles(
        id,
        title,
        slug,
        category,
        read_time
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Header */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="font-heading font-bold text-3xl md:text-4xl mb-2">
                    Welcome back, {profile?.display_name || user.email}
                  </h1>
                  <p className="text-muted-foreground">Continue your cybersecurity learning journey</p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="/profile">
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{enrollments?.length || 0}</p>
                        <p className="text-sm text-muted-foreground">Courses Enrolled</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-secondary/10 rounded-lg">
                        <Shield className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{bookmarks?.length || 0}</p>
                        <p className="text-sm text-muted-foreground">Bookmarked Articles</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <TrendingUp className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{enrollments?.filter((e) => e.completed).length || 0}</p>
                        <p className="text-sm text-muted-foreground">Completed Courses</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* My Courses */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading">My Courses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {enrollments && enrollments.length > 0 ? (
                      <div className="space-y-4">
                        {enrollments.slice(0, 3).map((enrollment) => (
                          <div key={enrollment.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex-1">
                              <h4 className="font-semibold">{enrollment.courses?.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {enrollment.courses?.category}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {enrollment.courses?.difficulty}
                                </Badge>
                              </div>
                              <div className="mt-2">
                                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                                  <span>Progress</span>
                                  <span>{enrollment.progress}%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                  <div
                                    className="bg-primary h-2 rounded-full"
                                    style={{ width: `${enrollment.progress}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                            <Link href={`/learning/${enrollment.courses?.slug}`}>
                              <Button variant="ghost" size="sm">
                                Continue
                              </Button>
                            </Link>
                          </div>
                        ))}
                        {enrollments.length > 3 && (
                          <Link href="/learning">
                            <Button variant="outline" className="w-full bg-transparent">
                              View All Courses
                            </Button>
                          </Link>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h4 className="font-semibold mb-2">No courses yet</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Start your cybersecurity learning journey today
                        </p>
                        <Link href="/learning">
                          <Button>Browse Courses</Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Bookmarked Articles */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-heading">Bookmarked Articles</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {bookmarks && bookmarks.length > 0 ? (
                      <div className="space-y-4">
                        {bookmarks.map((bookmark) => (
                          <div key={bookmark.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex-1">
                              <h4 className="font-semibold line-clamp-1">{bookmark.articles?.title}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {bookmark.articles?.category}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {bookmark.articles?.read_time} min read
                                </span>
                              </div>
                            </div>
                            <Link href={`/articles/${bookmark.articles?.slug}`}>
                              <Button variant="ghost" size="sm">
                                Read
                              </Button>
                            </Link>
                          </div>
                        ))}
                        <Link href="/articles">
                          <Button variant="outline" className="w-full bg-transparent">
                            Browse Articles
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h4 className="font-semibold mb-2">No bookmarks yet</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Save articles to read later and build your knowledge base
                        </p>
                        <Link href="/articles">
                          <Button>Browse Articles</Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
