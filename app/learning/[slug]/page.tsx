import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Users, Clock, Play, CheckCircle, ArrowLeft, GraduationCap } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { EnrollButton } from "@/components/enroll-button"

interface CoursePageProps {
  params: Promise<{ slug: string }>
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch course with modules and lessons
  const { data: course } = await supabase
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
      profiles!courses_instructor_id_fkey(display_name, bio, avatar_url)
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .single()

  if (!course) {
    notFound()
  }

  // Fetch course modules with lessons
  const { data: modules } = await supabase
    .from("course_modules")
    .select(`
      id,
      title,
      slug,
      module_order,
      course_lessons(
        id,
        title,
        slug,
        lesson_order,
        lesson_type,
        duration
      )
    `)
    .eq("course_id", course.id)
    .order("module_order", { ascending: true })

  // Calculate total lessons and duration
  const totalLessons = modules?.reduce((acc, module) => acc + (module.course_lessons?.length || 0), 0) || 0
  const totalDuration =
    modules?.reduce(
      (acc, module) =>
        acc + (module.course_lessons?.reduce((lessonAcc, lesson) => lessonAcc + (lesson.duration || 0), 0) || 0),
      0,
    ) || 0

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

  const getLessonIcon = (lessonType: string) => {
    switch (lessonType) {
      case "video":
        return <Play className="h-4 w-4" />
      case "article":
        return <BookOpen className="h-4 w-4" />
      case "quiz":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Course Header */}
        <section className="py-12 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Back Button */}
              <Link
                href="/learning"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Learning Hub
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Course Info */}
                <div className="lg:col-span-2">
                  {/* Category and Difficulty */}
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="outline">{course.category}</Badge>
                    <Badge variant={getDifficultyColor(course.difficulty) as any}>{course.difficulty}</Badge>
                  </div>

                  {/* Title */}
                  <h1 className="font-heading font-bold text-3xl md:text-4xl mb-4">{course.title}</h1>

                  {/* Description */}
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{course.description}</p>

                  {/* Stats */}
                  <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.enrollment_count} students enrolled
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {totalLessons} lessons
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {Math.round(totalDuration / 60)} hours total
                    </div>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                      {course.profiles?.display_name?.charAt(0) || "I"}
                    </div>
                    <div>
                      <p className="font-semibold">Instructor: {course.profiles?.display_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {course.profiles?.bio || "Cybersecurity expert and educator"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enrollment Card */}
                <div className="lg:col-span-1">
                  <Card className="sticky top-8">
                    <CardHeader>
                      <div className="aspect-video bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                        <GraduationCap className="h-12 w-12 text-secondary" />
                      </div>
                      <h3 className="font-heading font-semibold text-xl">Start Learning Today</h3>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Course Progress</span>
                          <span>0%</span>
                        </div>
                        <Progress value={0} className="h-2" />
                      </div>
                      <EnrollButton courseId={course.id} />
                      <div className="text-center text-sm text-muted-foreground">
                        Join {course.enrollment_count} other students
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-heading font-bold text-2xl md:text-3xl mb-8">Course Content</h2>

              {modules && modules.length > 0 ? (
                <div className="space-y-6">
                  {modules.map((module, moduleIndex) => (
                    <Card key={module.id}>
                      <CardHeader>
                        <h3 className="font-heading font-semibold text-xl">
                          Module {moduleIndex + 1}: {module.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {module.course_lessons?.length || 0} lessons •{" "}
                          {Math.round(
                            (module.course_lessons?.reduce((acc, lesson) => acc + (lesson.duration || 0), 0) || 0) / 60,
                          )}{" "}
                          hours
                        </p>
                      </CardHeader>
                      <CardContent>
                        {module.course_lessons && module.course_lessons.length > 0 ? (
                          <div className="space-y-3">
                            {module.course_lessons
                              .sort((a, b) => a.lesson_order - b.lesson_order)
                              .map((lesson, lessonIndex) => (
                                <div
                                  key={lesson.id}
                                  className="flex items-center justify-between p-3 rounded-lg border bg-card/50"
                                >
                                  <div className="flex items-center gap-3">
                                    {getLessonIcon(lesson.lesson_type)}
                                    <div>
                                      <h4 className="font-medium">
                                        {lessonIndex + 1}. {lesson.title}
                                      </h4>
                                      <p className="text-sm text-muted-foreground capitalize">
                                        {lesson.lesson_type} • {lesson.duration} min
                                      </p>
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm" disabled>
                                    Preview
                                  </Button>
                                </div>
                              ))}
                          </div>
                        ) : (
                          <p className="text-muted-foreground">No lessons available for this module.</p>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-xl mb-2">Course content coming soon</h3>
                  <p className="text-muted-foreground">The instructor is preparing the course materials.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
