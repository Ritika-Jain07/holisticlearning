"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-context"
import type { LessonProgress } from "@/lib/analytics"
import { BookOpen, Clock, CheckCircle, Play, Target } from "lucide-react"

interface LessonProgressCardProps {
  lessonId: string
  lessonTitle: string
  lessonDescription: string
  mentorId: string
  subject: string
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  onStartLesson?: () => void
}

export function LessonProgressCard({
  lessonId,
  lessonTitle,
  lessonDescription,
  mentorId,
  subject,
  difficulty,
  duration,
  onStartLesson,
}: LessonProgressCardProps) {
  const { user } = useAuth()
  const [lessonProgress, setLessonProgress] = useState<LessonProgress | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProgress = async () => {
      if (!user?.uid) return

      try {
        // This would typically fetch from Firestore, but for demo we'll simulate
        // In a real implementation, you'd query the lessonProgress collection
        const mockProgress: LessonProgress = {
          id: `${user.uid}-${lessonId}`,
          studentId: user.uid,
          lessonId,
          mentorId,
          subject,
          status: Math.random() > 0.7 ? "completed" : Math.random() > 0.4 ? "in_progress" : "not_started",
          progress: Math.floor(Math.random() * 100),
          timeSpent: Math.floor(Math.random() * 60),
          lastAccessed: { toDate: () => new Date() } as any,
          createdAt: { toDate: () => new Date() } as any,
        }

        setLessonProgress(mockProgress)
      } catch (error) {
        console.error("Failed to load lesson progress:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProgress()
  }, [user, lessonId, mentorId, subject])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in_progress":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "in_progress":
        return <Clock className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  if (loading) {
    return (
      <Card className="animate-pulse">
        <CardHeader>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </CardHeader>
        <CardContent>
          <div className="h-2 bg-gray-200 rounded w-full"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-l-4 border-l-teal-500">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg mb-1">{lessonTitle}</CardTitle>
            <CardDescription className="text-sm">{lessonDescription}</CardDescription>
          </div>
          <div className="flex gap-2 ml-4">
            <Badge variant="outline" className={getDifficultyColor(difficulty)}>
              {difficulty}
            </Badge>
            <Badge variant="outline">{duration}</Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Section */}
        {lessonProgress && (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Badge className={getStatusColor(lessonProgress.status)}>
                {getStatusIcon(lessonProgress.status)}
                <span className="ml-1 capitalize">{lessonProgress.status.replace("_", " ")}</span>
              </Badge>
              <span className="text-sm text-gray-600">{lessonProgress.progress}% complete</span>
            </div>

            <Progress value={lessonProgress.progress} className="h-2" />

            <div className="flex justify-between text-sm text-gray-600">
              <span>Time spent: {formatTime(lessonProgress.timeSpent)}</span>
              <span>Last accessed: {lessonProgress.lastAccessed.toDate().toLocaleDateString()}</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button onClick={onStartLesson} className="flex-1 bg-teal-600 hover:bg-teal-700">
            <Play className="mr-2 h-4 w-4" />
            {lessonProgress?.status === "completed"
              ? "Review"
              : lessonProgress?.status === "in_progress"
                ? "Continue"
                : "Start"}
          </Button>

          {lessonProgress?.status === "in_progress" && (
            <Button variant="outline" size="sm">
              <Target className="mr-2 h-4 w-4" />
              Track Progress
            </Button>
          )}
        </div>

        {/* Subject Tag */}
        <div className="pt-2 border-t border-gray-100">
          <Badge variant="secondary" className="text-xs">
            {subject}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
