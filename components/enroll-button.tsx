"use client"

import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"
import { useRouter } from "next/navigation"

interface EnrollButtonProps {
  courseId: string
}

export function EnrollButton({ courseId }: EnrollButtonProps) {
  const router = useRouter()

  const handleEnroll = () => {
    // For now, redirect to sign up. In a real app, this would handle enrollment
    router.push("/auth/sign-up")
  }

  return (
    <Button onClick={handleEnroll} className="w-full" size="lg">
      <BookOpen className="h-4 w-4 mr-2" />
      Enroll Now - Free
    </Button>
  )
}
