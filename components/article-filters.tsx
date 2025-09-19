"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, BookOpen, TrendingUp, MessageSquare } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

interface ArticleFiltersProps {
  currentCategory?: string
}

export function ArticleFilters({ currentCategory }: ArticleFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const categories = [
    { value: "all", label: "All Articles", icon: BookOpen, count: "All" },
    { value: "Threat-Alert", label: "Threat Alerts", icon: AlertTriangle, count: "Latest" },
    { value: "Tutorial", label: "Tutorials", icon: BookOpen, count: "Learn" },
    { value: "News", label: "News", icon: TrendingUp, count: "Updates" },
    { value: "Opinion", label: "Opinion", icon: MessageSquare, count: "Insights" },
  ]

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (category === "all") {
      params.delete("category")
    } else {
      params.set("category", category)
    }

    router.push(`/articles?${params.toString()}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-lg">Filter Articles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = currentCategory === category.value || (!currentCategory && category.value === "all")

          return (
            <Button
              key={category.value}
              variant={isActive ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => handleCategoryChange(category.value)}
            >
              <Icon className="h-4 w-4 mr-2" />
              {category.label}
              <Badge variant="secondary" className="ml-auto">
                {category.count}
              </Badge>
            </Button>
          )
        })}
      </CardContent>
    </Card>
  )
}
