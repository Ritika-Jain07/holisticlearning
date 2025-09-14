"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { YouTubePlayer } from "@/components/youtube-player"
import {
  BookOpen,
  Calculator,
  Heart,
  DollarSign,
  History,
  PenTool,
  Palette,
  Code,
  FileText,
  Brain,
  Target,
  TrendingUp,
  Award,
  Clock,
  User,
  LogOut,
  Home,
  BarChart3,
  Calendar,
  Zap,
  Star,
  Activity,
  Timer,
} from "lucide-react"
import { mentorsData } from "@/components/mentor-data"
import { AnalyticsService, type StudentAnalytics } from "@/lib/analytics"

const subjects = [
  { id: "science", name: "Science", icon: BookOpen, color: "bg-teal-600", mentor: "ishan" },
  { id: "math", name: "Math", icon: Calculator, color: "bg-blue-600", mentor: "ishan" },
  { id: "spirituality", name: "Spirituality", icon: Heart, color: "bg-purple-600", mentor: "nandani" },
  { id: "finance", name: "Finance", icon: DollarSign, color: "bg-green-600", mentor: "nandani" },
  { id: "history", name: "History", icon: History, color: "bg-amber-600", mentor: "mira" },
  { id: "literature", name: "Literature", icon: PenTool, color: "bg-indigo-600", mentor: "rahul" },
  { id: "arts", name: "Arts", icon: Palette, color: "bg-rose-600", mentor: "ananya" },
  { id: "coding", name: "Coding", icon: Code, color: "bg-cyan-600", mentor: "aryan" },
]

export default function StudentDashboard() {
  const { user, userProfile, logout } = useAuth()
  const router = useRouter()
  const [selectedSubject, setSelectedSubject] = useState("science")
  const [progress, setProgress] = useState(65)
  const [completedLessons, setCompletedLessons] = useState(12)
  const [totalLessons] = useState(20)
  const [analytics, setAnalytics] = useState<StudentAnalytics | null>(null)
  const [loadingAnalytics, setLoadingAnalytics] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [user, router])

  useEffect(() => {
    const loadAnalytics = async () => {
      if (user?.uid) {
        try {
          const analyticsData = await AnalyticsService.getStudentAnalytics(user.uid)
          setAnalytics(analyticsData)
        } catch (error) {
          console.error("Failed to load analytics:", error)
        } finally {
          setLoadingAnalytics(false)
        }
      }
    }

    loadAnalytics()
  }, [user])

  if (!user || !userProfile) {
    return <div>Loading...</div>
  }

  if (userProfile.role !== "student") {
    router.push("/mentor-dashboard")
    return <div>Redirecting...</div>
  }

  const currentSubject = subjects.find((s) => s.id === selectedSubject)
  const currentMentor = mentorsData.find((m) => m.id === currentSubject?.mentor)

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  const getAgeGroup = (grade?: number): "5-8" | "9-12" | "13-15" | "16-18" => {
    if (!grade) return "5-8"
    if (grade <= 3) return "5-8"
    if (grade <= 7) return "9-12"
    if (grade <= 10) return "13-15"
    return "16-18"
  }

  const ageGroup = getAgeGroup(userProfile.grade)
  const relevantTopics = currentMentor?.topics.filter((topic) => topic.ageGroup === ageGroup) || []

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
              Student Dashboard
            </h1>
            <Badge variant="secondary" className="bg-teal-100 text-teal-800">
              Grade {userProfile.grade}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {userProfile.name}</span>
            <Button variant="outline" size="sm" onClick={() => router.push("/")}>
              <Home className="mr-2 h-4 w-4" />
              Home
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm h-screen sticky top-0 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Subjects</h2>
            <nav className="space-y-2">
              {subjects.map((subject) => (
                <button
                  key={subject.id}
                  onClick={() => setSelectedSubject(subject.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    selectedSubject === subject.id
                      ? "bg-gradient-to-r from-teal-500 to-purple-500 text-white shadow-lg"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <subject.icon className="h-5 w-5" />
                  <span className="font-medium">{subject.name}</span>
                </button>
              ))}
            </nav>

            {/* Enhanced Progress Overview */}
            <div className="mt-8 p-4 bg-gradient-to-br from-teal-50 to-purple-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Overall Progress</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Completed Lessons</span>
                  <span>
                    {analytics?.completedLessons || completedLessons}/{analytics?.totalLessons || totalLessons}
                  </span>
                </div>
                <Progress
                  value={analytics ? (analytics.completedLessons / analytics.totalLessons) * 100 : progress}
                  className="h-2"
                />
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Award className="h-4 w-4" />
                  <span>
                    {analytics ? Math.round((analytics.completedLessons / analytics.totalLessons) * 100) : progress}%
                    Complete
                  </span>
                </div>
                {analytics && (
                  <div className="space-y-2 pt-2 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Timer className="h-4 w-4" />
                      <span>{formatTime(analytics.totalTimeSpent)} studied</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Star className="h-4 w-4" />
                      <span>{Math.round(analytics.averageScore)}% avg score</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Zap className="h-4 w-4" />
                      <span>{analytics.streakDays} day streak</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Subject Header */}
            <div className="flex items-center gap-4 mb-6">
              {currentSubject && (
                <>
                  <div className={`p-3 ${currentSubject.color} rounded-lg`}>
                    <currentSubject.icon className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">{currentSubject.name}</h2>
                    <p className="text-gray-600">with {currentMentor?.name}</p>
                  </div>
                </>
              )}
            </div>

            <Tabs defaultValue="lessons" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="lessons">Lessons</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
                <TabsTrigger value="habits">Daily Habits</TabsTrigger>
                {(userProfile.grade === 10 || userProfile.grade === 12) && (
                  <TabsTrigger value="career">Career Advice</TabsTrigger>
                )}
              </TabsList>

              <TabsContent value="lessons" className="space-y-6">
                {/* YouTube Integration Section */}
                <YouTubePlayer mentorId={currentMentor?.id || "ishan"} subject={selectedSubject} ageGroup={ageGroup} />

                {/* Lesson Content */}
                <div className="grid gap-6">
                  {relevantTopics.map((topic, index) => (
                    <Card key={topic.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl">{topic.title}</CardTitle>
                            <CardDescription className="mt-2">{topic.description}</CardDescription>
                          </div>
                          <div className="flex gap-2">
                            <Badge variant="outline">{topic.difficulty}</Badge>
                            <Badge variant="secondary">{topic.duration}</Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 leading-relaxed mb-6">{topic.content}</p>

                        <div className="flex gap-3 flex-wrap">
                          <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                            <FileText className="mr-2 h-4 w-4" />
                            Generate Summary
                          </Button>
                          <Button size="sm" variant="outline">
                            <Brain className="mr-2 h-4 w-4" />
                            Take Quiz
                          </Button>
                          <Button size="sm" variant="outline">
                            <Target className="mr-2 h-4 w-4" />
                            Daily Habit Tip
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                {loadingAnalytics ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto"></div>
                    <p className="text-gray-500 mt-2">Loading analytics...</p>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {/* Analytics Overview Cards */}
                    <div className="grid md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-teal-100 rounded-lg">
                              <BookOpen className="h-6 w-6 text-teal-600" />
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-gray-800">{analytics?.completedLessons || 0}</p>
                              <p className="text-sm text-gray-600">Lessons Completed</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-purple-100 rounded-lg">
                              <Timer className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-gray-800">
                                {formatTime(analytics?.totalTimeSpent || 0)}
                              </p>
                              <p className="text-sm text-gray-600">Time Studied</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-yellow-100 rounded-lg">
                              <Star className="h-6 w-6 text-yellow-600" />
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-gray-800">
                                {Math.round(analytics?.averageScore || 0)}%
                              </p>
                              <p className="text-sm text-gray-600">Average Score</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-100 rounded-lg">
                              <Zap className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-gray-800">{analytics?.streakDays || 0}</p>
                              <p className="text-sm text-gray-600">Day Streak</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Subject Performance */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="h-5 w-5" />
                          Subject Performance
                        </CardTitle>
                        <CardDescription>Your progress across different subjects</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Object.entries(analytics?.subjectProgress || {}).map(([subject, data]) => (
                            <div key={subject} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{subject}</span>
                                <div className="flex gap-4 text-sm text-gray-600">
                                  <span>
                                    {data.completed}/{data.total} lessons
                                  </span>
                                  <span>{Math.round(data.averageScore)}% avg</span>
                                  <span>{formatTime(data.timeSpent)}</span>
                                </div>
                              </div>
                              <Progress value={(data.completed / data.total) * 100} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Learning Activity */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Activity className="h-5 w-5" />
                            Weekly Activity
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {Object.entries(analytics?.weeklyActivity || {})
                              .slice(0, 7)
                              .map(([date, minutes]) => (
                                <div key={date} className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">{new Date(date).toLocaleDateString()}</span>
                                  <span className="font-medium">{formatTime(minutes)}</span>
                                </div>
                              ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Monthly Progress
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {Object.entries(analytics?.monthlyProgress || {})
                              .slice(0, 6)
                              .map(([month, lessons]) => (
                                <div key={month} className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">{month}</span>
                                  <span className="font-medium">{lessons} lessons</span>
                                </div>
                              ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="progress" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Learning Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {subjects.map((subject) => (
                          <div key={subject.id} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>{subject.name}</span>
                              <span>{Math.floor(Math.random() * 40 + 60)}%</span>
                            </div>
                            <Progress value={Math.floor(Math.random() * 40 + 60)} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5" />
                        Achievements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                          <Award className="h-6 w-6 text-yellow-600" />
                          <div>
                            <p className="font-medium text-yellow-800">Quick Learner</p>
                            <p className="text-sm text-yellow-600">Completed 5 lessons this week</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                          <Target className="h-6 w-6 text-green-600" />
                          <div>
                            <p className="font-medium text-green-800">Habit Builder</p>
                            <p className="text-sm text-green-600">7-day learning streak</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="habits" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Daily Habits from {currentMentor?.name}
                    </CardTitle>
                    <CardDescription>Build positive habits with guidance from your mentor</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {currentMentor?.dailyHabits.map((habit, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <input type="checkbox" className="rounded" />
                          <span className="text-gray-700">{habit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {(userProfile.grade === 10 || userProfile.grade === 12) && (
                <TabsContent value="career" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        Career Guidance
                      </CardTitle>
                      <CardDescription>Special guidance for Grade {userProfile.grade} students</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-semibold text-blue-800 mb-2">Stream Selection</h4>
                          <p className="text-blue-700">
                            Explore different academic streams and career paths based on your interests and strengths.
                          </p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg">
                          <h4 className="font-semibold text-green-800 mb-2">College Preparation</h4>
                          <p className="text-green-700">
                            Get ready for entrance exams and college applications with targeted preparation strategies.
                          </p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                          <h4 className="font-semibold text-purple-800 mb-2">Skill Development</h4>
                          <p className="text-purple-700">
                            Build essential skills for your chosen career path through practical projects and
                            activities.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )}
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
