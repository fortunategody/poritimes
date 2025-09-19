import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Users, Search, GraduationCap } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { CourseFilters } from "@/components/course-filters"

interface SearchParams {
  category?: string
  difficulty?: string
  search?: string
}

export default async function LearningPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const supabase = await createClient()

  // Build query based on filters
  let query = supabase
    .from("courses")
    .select(`
      id,
      title,
      slug,
      description,
      difficulty,
      category,
      enrollment_count,
      thumbnail_url,
      profiles!courses_instructor_id_fkey(display_name, avatar_url)
    `)
    .eq("is_published", true)
    .order("enrollment_count", { ascending: false })

  // Apply category filter
  if (params.category && params.category !== "all") {
    query = query.eq("category", params.category)
  }

  // Apply difficulty filter
  if (params.difficulty && params.difficulty !== "all") {
    query = query.eq("difficulty", params.difficulty)
  }

  // Apply search filter
  if (params.search) {
    query = query.or(`title.ilike.%${params.search}%,description.ilike.%${params.search}%`)
  }

  const { data: courses } = await query

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "secondary"
      case "Intermediate":
        return "default"
      case "Advanced":
        return "destructive"
      default:
        return "default"
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Header */}
        <section className="py-16 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <GraduationCap className="h-12 w-12 text-secondary" />
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Learning Hub</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Master cybersecurity and networking with expert-designed courses. From beginner fundamentals to advanced
                techniques.
              </p>

              {/* Search */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search courses..." className="pl-10" defaultValue={params.search || ""} />
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Courses */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="lg:w-64 flex-shrink-0">
                <CourseFilters currentCategory={params.category} currentDifficulty={params.difficulty} />
              </aside>

              {/* Courses Grid */}
              <div className="flex-1">
                {courses && courses.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <p className="text-muted-foreground">
                        {courses.length} course{courses.length !== 1 ? "s" : ""} found
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {courses.map((course) => (
                        <Card key={course.id} className="group hover:shadow-lg transition-all duration-300">
                          <CardHeader>
                            <div className="flex items-center justify-between mb-3">
                              <Badge variant="outline" className="text-xs">
                                {course.category}
                              </Badge>
                              <Badge variant={getDifficultyColor(course.difficulty) as any}>{course.difficulty}</Badge>
                            </div>
                            <h2 className="font-heading font-semibold text-xl group-hover:text-primary transition-colors line-clamp-2">
                              {course.title}
                            </h2>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                              {course.description}
                            </p>
                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {course.enrollment_count} enrolled
                              </div>
                              <span>By {course.profiles?.display_name}</span>
                            </div>
                            <Link href={`/learning/${course.slug}`}>
                              <Button className="w-full">
                                <BookOpen className="h-4 w-4 mr-2" />
                                Start Course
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
                    <h3 className="font-heading font-semibold text-xl mb-2">No courses found</h3>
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
