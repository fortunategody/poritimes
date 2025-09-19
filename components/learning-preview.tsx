import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Users } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export async function LearningPreview() {
  const supabase = await createClient()

  // Fetch featured courses from database
  const { data: courses } = await supabase
    .from("courses")
    .select(`
      id,
      title,
      slug,
      description,
      difficulty,
      category,
      enrollment_count,
      profiles!courses_instructor_id_fkey(display_name)
    `)
    .eq("is_published", true)
    .order("enrollment_count", { ascending: false })
    .limit(3)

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
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Master Cybersecurity Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive courses designed by industry experts to advance your cybersecurity knowledge and career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {courses?.map((course) => (
            <Card key={course.id} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                  <Badge variant={getDifficultyColor(course.difficulty) as any}>{course.difficulty}</Badge>
                </div>
                <h3 className="font-heading font-semibold text-xl group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">{course.description}</p>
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

        <div className="text-center">
          <Link href="/learning">
            <Button size="lg" variant="outline">
              Explore All Courses
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
