"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Play, BookOpen, Clock, Target, Lightbulb, FileText, Brain } from "lucide-react"
import { getMentorById, getTopicsByAgeGroup, type Mentor, type Topic } from "@/components/mentor-data"
import { SummaryGenerator } from "@/components/summary-generator"
import { QuizSystem } from "@/components/quiz-system"

export default function MentorPage() {
  const params = useParams()
  const router = useRouter()
  const mentorId = params.id as string

  const [mentor, setMentor] = useState<Mentor | null>(null)
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>("9-12")
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [availableTopics, setAvailableTopics] = useState<Topic[]>([])
  const [showSummary, setShowSummary] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)

  useEffect(() => {
    const mentorData = getMentorById(mentorId)
    if (mentorData) {
      setMentor(mentorData)
      const topics = getTopicsByAgeGroup(mentorId, selectedAgeGroup)
      setAvailableTopics(topics)
      if (topics.length > 0) {
        setSelectedTopic(topics[0])
      }
    }
  }, [mentorId, selectedAgeGroup])

  const handleAgeGroupChange = (ageGroup: string) => {
    setSelectedAgeGroup(ageGroup)
    const topics = getTopicsByAgeGroup(mentorId, ageGroup)
    setAvailableTopics(topics)
    if (topics.length > 0) {
      setSelectedTopic(topics[0])
    }
  }

  const getRandomHabit = () => {
    if (!mentor) return ""
    const randomIndex = Math.floor(Math.random() * mentor.dailyHabits.length)
    return mentor.dailyHabits[randomIndex]
  }

  if (!mentor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Mentor not found</h1>
          <Button onClick={() => router.push("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/10">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => router.push("/")} className="hover:bg-muted/50">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{mentor.emoji}</span>
              <div>
                <h1 className="text-xl font-bold">{mentor.name}</h1>
                <p className="text-sm text-muted-foreground">{mentor.specialty}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Age Group Selector */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Select Age Group</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedAgeGroup} onValueChange={handleAgeGroupChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5-8">Ages 5-8</SelectItem>
                    <SelectItem value="9-12">Ages 9-12</SelectItem>
                    <SelectItem value="13-15">Ages 13-15</SelectItem>
                    <SelectItem value="16-18">Ages 16-18</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Topics List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Available Lessons
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {availableTopics.map((topic) => (
                  <Button
                    key={topic.id}
                    variant={selectedTopic?.id === topic.id ? "default" : "ghost"}
                    className="w-full justify-start text-left h-auto p-3"
                    onClick={() => setSelectedTopic(topic)}
                  >
                    <div>
                      <div className="font-medium">{topic.title}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                        <Clock className="h-3 w-3" />
                        {topic.duration}
                        <Badge variant="outline" className="text-xs">
                          {topic.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Daily Habit */}
            <Card className="bg-gradient-to-br from-accent/20 to-secondary/20 border-accent/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Daily Habit Tip
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <p className="text-sm font-medium">{getRandomHabit()}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedTopic ? (
              <div className="space-y-6">
                {/* Topic Header */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-2">{selectedTopic.title}</CardTitle>
                        <CardDescription className="text-base mb-4">{selectedTopic.description}</CardDescription>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {selectedTopic.duration}
                          </div>
                          <Badge variant="outline">{selectedTopic.difficulty}</Badge>
                          <Badge variant="secondary">Ages {selectedTopic.ageGroup}</Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                {/* Video Placeholder */}
                <Card>
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                          <Play className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg">Video Lesson</p>
                          <p className="text-sm text-muted-foreground">{selectedTopic.videoPlaceholder}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Lesson Content */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Lesson Content</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <p className="text-base leading-relaxed">{selectedTopic.content}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="flex-1 rounded-xl py-6" onClick={() => setShowSummary(true)}>
                    <FileText className="mr-2 h-5 w-5" />
                    Generate Summary
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 rounded-xl py-6 border-2 bg-transparent"
                    onClick={() => setShowQuiz(true)}
                  >
                    <Brain className="mr-2 h-5 w-5" />
                    Take Quiz
                  </Button>
                </div>
              </div>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a lesson to get started</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Summary Modal */}
      {showSummary && selectedTopic && <SummaryGenerator topic={selectedTopic} onClose={() => setShowSummary(false)} />}

      {/* Quiz Modal */}
      {showQuiz && selectedTopic && <QuizSystem topic={selectedTopic} onClose={() => setShowQuiz(false)} />}
    </div>
  )
}
