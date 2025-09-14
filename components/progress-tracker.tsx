"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-context"
import { AnalyticsService } from "@/lib/analytics"
import { Play, Pause, CheckCircle, Clock, Target, TrendingUp, Zap } from "lucide-react"

interface ProgressTrackerProps {
  lessonId?: string
  mentorId: string
  subject: string
  onProgressUpdate?: (progress: number) => void
  showDetailedStats?: boolean
}

export function ProgressTracker({
  lessonId,
  mentorId,
  subject,
  onProgressUpdate,
  showDetailedStats = false,
}: ProgressTrackerProps) {
  const { user } = useAuth()
  const [isActive, setIsActive] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)
  const [startTime, setStartTime] = useState<Date | null>(null)

  // Timer effect for tracking session time
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && startTime) {
      interval = setInterval(() => {
        const now = new Date()
        const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000 / 60) // minutes
        setTimeSpent(elapsed)
      }, 60000) // Update every minute
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, startTime])

  const startSession = async () => {
    if (!user?.uid) return

    try {
      const newSessionId = await AnalyticsService.startSession(user.uid, mentorId, subject, lessonId)
      setSessionId(newSessionId)
      setIsActive(true)
      setStartTime(new Date())
      console.log("[v0] Started learning session:", newSessionId)
    } catch (error) {
      console.error("Failed to start session:", error)
    }
  }

  const pauseSession = () => {
    setIsActive(false)
    console.log("[v0] Paused learning session")
  }

  const resumeSession = () => {
    setIsActive(true)
    console.log("[v0] Resumed learning session")
  }

  const endSession = async (finalProgress = progress) => {
    if (!sessionId || !user?.uid) return

    try {
      await AnalyticsService.endSession(sessionId, finalProgress)

      // Update lesson progress if lessonId is provided
      if (lessonId) {
        await AnalyticsService.updateLessonProgress(user.uid, lessonId, mentorId, subject, finalProgress)
      }

      setIsActive(false)
      setSessionId(null)
      setStartTime(null)

      if (onProgressUpdate) {
        onProgressUpdate(finalProgress)
      }

      console.log("[v0] Ended learning session with progress:", finalProgress)
    } catch (error) {
      console.error("Failed to end session:", error)
    }
  }

  const updateProgress = (newProgress: number) => {
    setProgress(newProgress)

    // Auto-complete session if progress reaches 100%
    if (newProgress >= 100 && sessionId) {
      endSession(100)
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

  return (
    <div className="space-y-4">
      {/* Main Progress Tracker */}
      <Card className="border-2 border-dashed border-teal-200 bg-gradient-to-r from-teal-50 to-purple-50">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-teal-600" />
                Learning Progress
              </CardTitle>
              <CardDescription>Track your progress through this lesson</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {isActive ? (
                <Badge variant="default" className="bg-green-600">
                  <Clock className="mr-1 h-3 w-3" />
                  Active
                </Badge>
              ) : (
                <Badge variant="outline">
                  <Pause className="mr-1 h-3 w-3" />
                  Paused
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Completion</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Time Tracking */}
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Time spent: {formatTime(timeSpent)}</span>
            {startTime && <span>Started: {startTime.toLocaleTimeString()}</span>}
          </div>

          {/* Control Buttons */}
          <div className="flex gap-2">
            {!isActive && !sessionId ? (
              <Button onClick={startSession} className="bg-teal-600 hover:bg-teal-700">
                <Play className="mr-2 h-4 w-4" />
                Start Learning
              </Button>
            ) : isActive ? (
              <Button onClick={pauseSession} variant="outline">
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </Button>
            ) : (
              <Button onClick={resumeSession} className="bg-teal-600 hover:bg-teal-700">
                <Play className="mr-2 h-4 w-4" />
                Resume
              </Button>
            )}

            {sessionId && (
              <Button onClick={() => endSession()} variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Complete
              </Button>
            )}

            {/* Progress Update Buttons */}
            <div className="flex gap-1 ml-auto">
              <Button size="sm" variant="outline" onClick={() => updateProgress(25)}>
                25%
              </Button>
              <Button size="sm" variant="outline" onClick={() => updateProgress(50)}>
                50%
              </Button>
              <Button size="sm" variant="outline" onClick={() => updateProgress(75)}>
                75%
              </Button>
              <Button size="sm" variant="outline" onClick={() => updateProgress(100)}>
                100%
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Stats (optional) */}
      {showDetailedStats && (
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-800">{progress}%</p>
                  <p className="text-sm text-gray-600">Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-800">{formatTime(timeSpent)}</p>
                  <p className="text-sm text-gray-600">Time Spent</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Zap className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-800">{isActive ? "Active" : "Paused"}</p>
                  <p className="text-sm text-gray-600">Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

// Hook for using progress tracking in components
export function useProgressTracking(lessonId?: string, mentorId?: string, subject?: string) {
  const { user } = useAuth()
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isTracking, setIsTracking] = useState(false)

  const startTracking = async () => {
    if (!user?.uid || !mentorId || !subject) return null

    try {
      const newSessionId = await AnalyticsService.startSession(user.uid, mentorId, subject, lessonId)
      setSessionId(newSessionId)
      setIsTracking(true)
      return newSessionId
    } catch (error) {
      console.error("Failed to start tracking:", error)
      return null
    }
  }

  const stopTracking = async (progress = 100) => {
    if (!sessionId) return

    try {
      await AnalyticsService.endSession(sessionId, progress)

      if (lessonId && user?.uid && mentorId && subject) {
        await AnalyticsService.updateLessonProgress(user.uid, lessonId, mentorId, subject, progress)
      }

      setSessionId(null)
      setIsTracking(false)
    } catch (error) {
      console.error("Failed to stop tracking:", error)
    }
  }

  const updateProgress = async (progress: number) => {
    if (!lessonId || !user?.uid || !mentorId || !subject) return

    try {
      await AnalyticsService.updateLessonProgress(user.uid, lessonId, mentorId, subject, progress)
    } catch (error) {
      console.error("Failed to update progress:", error)
    }
  }

  return {
    sessionId,
    isTracking,
    startTracking,
    stopTracking,
    updateProgress,
  }
}
