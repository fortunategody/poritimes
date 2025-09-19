import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, Calendar } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export default async function ThreatAlertsPage() {
  const supabase = await createClient()

  // Fetch threat alert articles
  const { data: alerts } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      excerpt,
      is_critical,
      read_time,
      published_at,
      profiles!articles_author_id_fkey(display_name)
    `)
    .eq("status", "published")
    .eq("category", "Threat-Alert")
    .order("published_at", { ascending: false })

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
        <section className="py-16 bg-destructive/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="h-12 w-12 text-destructive" />
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">Threat Alerts</h1>
              <p className="text-lg text-muted-foreground">
                Stay informed about the latest cybersecurity threats, vulnerabilities, and critical security updates.
              </p>
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {alerts && alerts.length > 0 ? (
                <div className="space-y-6">
                  {alerts.map((alert) => (
                    <Card
                      key={alert.id}
                      className={`group hover:shadow-lg transition-all duration-300 ${
                        alert.is_critical ? "border-destructive/50 bg-destructive/5" : ""
                      }`}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <Badge variant="destructive" className="flex items-center gap-1">
                                <AlertTriangle className="h-4 w-4" />
                                Threat Alert
                              </Badge>
                              {alert.is_critical && (
                                <Badge variant="destructive" className="animate-pulse">
                                  Critical
                                </Badge>
                              )}
                            </div>
                            <h2 className="font-heading font-semibold text-xl md:text-2xl group-hover:text-primary transition-colors">
                              {alert.title}
                            </h2>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 leading-relaxed">{alert.excerpt}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-4">
                            <span>By {alert.profiles?.display_name}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {alert.read_time} min read
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(alert.published_at)}
                          </div>
                        </div>
                        <Link href={`/articles/${alert.slug}`}>
                          <Button variant={alert.is_critical ? "destructive" : "default"} className="w-full sm:w-auto">
                            Read Full Alert
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-xl mb-2">No threat alerts</h3>
                  <p className="text-muted-foreground">
                    No active threat alerts at this time. Check back regularly for updates.
                  </p>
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
