"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Shield, Cloud, Network } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

interface CourseFiltersProps {
  currentCategory?: string
  currentDifficulty?: string
}

export function CourseFilters({ currentCategory, currentDifficulty }: CourseFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const categories = [
    { value: "all", label: "All Categories", icon: BookOpen },
    { value: "Cybersecurity", label: "Cybersecurity", icon: Shield },
    { value: "Networking", label: "Networking", icon: Network },
    { value: "Cloud", label: "Cloud Security", icon: Cloud },
  ]

  const difficulties = [
    { value: "all", label: "All Levels" },
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
  ]

  const handleFilterChange = (filterType: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value === "all") {
      params.delete(filterType)
    } else {
      params.set(filterType, value)
    }

    router.push(`/learning?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-lg">Category</CardTitle>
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
                onClick={() => handleFilterChange("category", category.value)}
              >
                <Icon className="h-4 w-4 mr-2" />
                {category.label}
              </Button>
            )
          })}
        </CardContent>
      </Card>

      {/* Difficulty Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-lg">Difficulty</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {difficulties.map((difficulty) => {
            const isActive =
              currentDifficulty === difficulty.value || (!currentDifficulty && difficulty.value === "all")

            return (
              <Button
                key={difficulty.value}
                variant={isActive ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => handleFilterChange("difficulty", difficulty.value)}
              >
                {difficulty.label}
              </Button>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
