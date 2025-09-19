import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, TrendingUp, BookOpen } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      <div className="absolute inset-0 bg-[url('/subtle-cybersecurity-network-pattern.jpg')] opacity-5" />

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Alert Badge */}
          <div className="flex justify-center mb-8">
            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
              <TrendingUp className="h-4 w-4 mr-2" />
              Latest: AI-Powered Cyber Attacks on the Rise
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-6 text-balance">
            Navigate the <span className="text-primary">Digital World</span> with Confidence
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance leading-relaxed max-w-3xl mx-auto">
            Your trusted source for cybersecurity insights, networking tutorials, and digital security best practices.
            Stay informed, stay secure.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/articles">
              <Button size="lg" className="px-8 py-6 text-lg font-medium">
                <Shield className="h-5 w-5 mr-2" />
                Explore Articles
              </Button>
            </Link>
            <Link href="/learning">
              <Button variant="outline" size="lg" className="px-8 py-6 text-lg font-medium bg-transparent">
                <BookOpen className="h-5 w-5 mr-2" />
                Start Learning
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">10K+</div>
              <div className="text-muted-foreground font-medium">Security Professionals</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">500+</div>
              <div className="text-muted-foreground font-medium">Expert Articles</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">24/7</div>
              <div className="text-muted-foreground font-medium">Threat Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
