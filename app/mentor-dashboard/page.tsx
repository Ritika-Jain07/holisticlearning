"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Users,
  MessageSquare,
  BarChart3,
  Save,
  Eye,
  LogOut,
  Home,
  FileText,
  HelpCircle,
  Clock,
  CheckCircle,
  TrendingUp,
  Activity,
  Timer,
  Star,
  Target,
  Calendar,
  UserCheck,
  Award,
  Zap,
} from "lucide-react"
import { AnalyticsService, type MentorAnalytics, type StudentSession } from "@/lib/analytics"

interface Lesson {
  id: string
  title: string
  description: string
  content: string
  ageGroup: "5-8" | "9-12" | "13-15" | "16-18"
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  subject: string
}

interface Quiz {
  id: string
  title: string
  questions: {
    question: string
    options: string[]
    correctAnswer: number
  }[]
  ageGroup: "5-8" | "9-12" | "13-15" | "16-18"
  subject: string
}

interface StudentQuestion {
  id: string
  studentName: string
  subject: string
  question: string
  timestamp: Date
  status: "pending" | "answered"
  answer?: string
}

export default function MentorDashboard() {
  const { user, userProfile, logout } = useAuth()
  const router = useRouter()
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [studentQuestions, setStudentQuestions] = useState<StudentQuestion[]>([
    {
      id: "1",
      studentName: "Arjun Patel",
      subject: "Science",
      question: "Can you explain photosynthesis in simple terms?",
      timestamp: new Date(),
      status: "pending",
    },
    {
      id: "2",
      studentName: "Priya Sharma",
      subject: "Math",
      question: "I'm struggling with algebra. Can you help?",
      timestamp: new Date(),
      status: "pending",
    },
  ])
  const [newLesson, setNewLesson] = useState<Partial<Lesson>>({})
  const [editingLesson, setEditingLesson] = useState<string | null>(null)
  const [analytics, setAnalytics] = useState<MentorAnalytics | null>(null)
  const [recentSessions, setRecentSessions] = useState<StudentSession[]>([])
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
          const [analyticsData, sessionsData] = await Promise.all([
            AnalyticsService.getMentorAnalytics(user.uid),
            AnalyticsService.getRecentSessions(user.uid, false, 10),
          ])
          setAnalytics(analyticsData)
          setRecentSessions(sessionsData)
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

  if (userProfile.role !== "mentor") {
    router.push("/dashboard")
    return <div>Redirecting...</div>
  }

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  const handleSaveLesson = () => {
    if (newLesson.title && newLesson.content) {
      const lesson: Lesson = {
        id: Date.now().toString(),
        title: newLesson.title,
        description: newLesson.description || "",
        content: newLesson.content,
        ageGroup: newLesson.ageGroup || "5-8",
        difficulty: newLesson.difficulty || "beginner",
        duration: newLesson.duration || "15 min",
        subject: newLesson.subject || "General",
      }
      setLessons([...lessons, lesson])
      setNewLesson({})
    }
  }

  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter((lesson) => lesson.id !== id))
  }

  const handleAnswerQuestion = (id: string, answer: string) => {
    setStudentQuestions(studentQuestions.map((q) => (q.id === id ? { ...q, answer, status: "answered" as const } : q)))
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
              Mentor Dashboard
            </h1>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              Mentor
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

      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Stats Overview */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{analytics?.totalLessons || lessons.length}</p>
                    <p className="text-sm text-gray-600">Total Lessons</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{analytics?.totalStudents || 156}</p>
                    <p className="text-sm text-gray-600">Total Students</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-yellow-100 rounded-lg">
                    <UserCheck className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{analytics?.activeStudents || 142}</p>
                    <p className="text-sm text-gray-600">Active Students</p>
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
                    <p className="text-2xl font-bold text-gray-800">{formatTime(analytics?.totalTeachingTime || 0)}</p>
                    <p className="text-sm text-gray-600">Teaching Time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="analytics" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="students">Student Tracking</TabsTrigger>
              <TabsTrigger value="lessons">Lessons</TabsTrigger>
              <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
              <TabsTrigger value="questions">Student Questions</TabsTrigger>
            </TabsList>

            <TabsContent value="analytics" className="space-y-6">
              {loadingAnalytics ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
                  <p className="text-gray-500 mt-2">Loading analytics...</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {/* Performance Overview */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Star className="h-5 w-5" />
                          Average Student Score
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-purple-600 mb-2">
                          {Math.round(analytics?.averageStudentScore || 0)}%
                        </div>
                        <Progress value={analytics?.averageStudentScore || 0} className="h-2" />
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="h-5 w-5" />
                          Student Engagement
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-teal-600 mb-2">
                          {Math.round(analytics?.studentEngagement || 0)}%
                        </div>
                        <Progress value={analytics?.studentEngagement || 0} className="h-2" />
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="h-5 w-5" />
                          Completion Rate
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-3xl font-bold text-green-600 mb-2">78%</div>
                        <Progress value={78} className="h-2" />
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
                      <CardDescription>Performance metrics across different subjects</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {Object.entries(analytics?.subjectStats || {}).map(([subject, stats]) => (
                          <div key={subject} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{subject}</span>
                              <div className="flex gap-4 text-sm text-gray-600">
                                <span>{stats.students} students</span>
                                <span>{stats.lessons} lessons</span>
                                <span>{Math.round(stats.averageScore)}% avg</span>
                                <span>{Math.round(stats.completionRate)}% completion</span>
                              </div>
                            </div>
                            <Progress value={stats.completionRate} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Weekly Performance */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Calendar className="h-5 w-5" />
                          Weekly Statistics
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {Object.entries(analytics?.weeklyStats || {})
                            .slice(0, 4)
                            .map(([week, stats]) => (
                              <div key={week} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm font-medium">{week}</span>
                                <div className="flex gap-4 text-sm text-gray-600">
                                  <span>{stats.activeStudents} students</span>
                                  <span>{stats.lessonsCompleted} lessons</span>
                                  <span>{Math.round(stats.averageScore)}% avg</span>
                                </div>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5" />
                          Recent Activity
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span>{analytics?.activeStudents || 0} students active this week</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>{analytics?.totalLessons || 0} total lessons created</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <span>
                              {studentQuestions.filter((q) => q.status === "pending").length} pending questions
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>{formatTime(analytics?.totalTeachingTime || 0)} total teaching time</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="students" className="space-y-6">
              <div className="grid gap-6">
                {/* Student Overview Cards */}
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                          <Users className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-800">{analytics?.totalStudents || 0}</p>
                          <p className="text-sm text-gray-600">Total Students</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                          <UserCheck className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-800">{analytics?.activeStudents || 0}</p>
                          <p className="text-sm text-gray-600">Active This Week</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-100 rounded-lg">
                          <Zap className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-800">
                            {Math.round(analytics?.studentEngagement || 0)}%
                          </p>
                          <p className="text-sm text-gray-600">Engagement Rate</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Student Sessions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Recent Student Sessions
                    </CardTitle>
                    <CardDescription>Latest learning sessions from your students</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {recentSessions.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No recent sessions found</p>
                    ) : (
                      <div className="space-y-3">
                        {recentSessions.map((session) => (
                          <div key={session.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium">Student Session</p>
                              <p className="text-sm text-gray-600">
                                {session.subject} • {session.startTime.toDate().toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {session.duration ? formatTime(session.duration) : "In Progress"}
                              </p>
                              <p className="text-sm text-gray-600">{session.progress}% complete</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Student Performance Insights */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Student Performance Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-800">Top Performing Students</h4>
                        <div className="space-y-2">
                          {["Arjun Patel", "Priya Sharma", "Rahul Kumar"].map((student, index) => (
                            <div key={student} className="flex justify-between items-center p-2 bg-green-50 rounded">
                              <span className="text-sm">{student}</span>
                              <Badge variant="secondary">{95 - index * 3}%</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-800">Students Needing Support</h4>
                        <div className="space-y-2">
                          {["Maya Singh", "Karan Verma", "Anita Das"].map((student, index) => (
                            <div key={student} className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                              <span className="text-sm">{student}</span>
                              <Badge variant="outline">{65 + index * 5}%</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="lessons" className="space-y-6">
              {/* Create New Lesson */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create New Lesson
                  </CardTitle>
                  <CardDescription>Add educational content for your students</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Lesson Title</Label>
                      <Input
                        id="title"
                        placeholder="Enter lesson title"
                        value={newLesson.title || ""}
                        onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Select
                        value={newLesson.subject || ""}
                        onValueChange={(value) => setNewLesson({ ...newLesson, subject: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Science">Science</SelectItem>
                          <SelectItem value="Math">Math</SelectItem>
                          <SelectItem value="Spirituality">Spirituality</SelectItem>
                          <SelectItem value="Finance">Finance</SelectItem>
                          <SelectItem value="History">History</SelectItem>
                          <SelectItem value="Literature">Literature</SelectItem>
                          <SelectItem value="Arts">Arts</SelectItem>
                          <SelectItem value="Coding">Coding</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ageGroup">Age Group</Label>
                      <Select
                        value={newLesson.ageGroup || ""}
                        onValueChange={(value) =>
                          setNewLesson({ ...newLesson, ageGroup: value as "5-8" | "9-12" | "13-15" | "16-18" })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select age group" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5-8">Ages 5-8</SelectItem>
                          <SelectItem value="9-12">Ages 9-12</SelectItem>
                          <SelectItem value="13-15">Ages 13-15</SelectItem>
                          <SelectItem value="16-18">Ages 16-18</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="difficulty">Difficulty</Label>
                      <Select
                        value={newLesson.difficulty || ""}
                        onValueChange={(value) =>
                          setNewLesson({ ...newLesson, difficulty: value as "beginner" | "intermediate" | "advanced" })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        placeholder="e.g., 15 min"
                        value={newLesson.duration || ""}
                        onChange={(e) => setNewLesson({ ...newLesson, duration: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      placeholder="Brief description of the lesson"
                      value={newLesson.description || ""}
                      onChange={(e) => setNewLesson({ ...newLesson, description: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="content">Lesson Content</Label>
                    <Textarea
                      id="content"
                      placeholder="Write your lesson content here..."
                      className="min-h-32"
                      value={newLesson.content || ""}
                      onChange={(e) => setNewLesson({ ...newLesson, content: e.target.value })}
                    />
                  </div>

                  <Button onClick={handleSaveLesson} className="bg-purple-600 hover:bg-purple-700">
                    <Save className="mr-2 h-4 w-4" />
                    Save Lesson
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Lessons */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Your Lessons
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {lessons.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No lessons created yet. Create your first lesson above!
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {lessons.map((lesson) => (
                        <div key={lesson.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-lg">{lesson.title}</h3>
                              <p className="text-gray-600 text-sm">{lesson.description}</p>
                            </div>
                            <div className="flex gap-2">
                              <Badge variant="outline">{lesson.ageGroup}</Badge>
                              <Badge variant="secondary">{lesson.difficulty}</Badge>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex gap-4 text-sm text-gray-500">
                              <span>{lesson.subject}</span>
                              <span>{lesson.duration}</span>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="mr-2 h-4 w-4" />
                                Preview
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteLesson(lesson.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quizzes" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HelpCircle className="h-5 w-5" />
                    Quiz Management
                  </CardTitle>
                  <CardDescription>Create and manage quizzes for your students</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">No quizzes created yet</p>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      <Plus className="mr-2 h-4 w-4" />
                      Create Your First Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="questions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Student Questions
                  </CardTitle>
                  <CardDescription>Review and respond to student questions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {studentQuestions.map((question) => (
                      <div key={question.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{question.studentName}</h3>
                              <Badge variant="outline">{question.subject}</Badge>
                              {question.status === "pending" ? (
                                <Badge variant="destructive">
                                  <Clock className="mr-1 h-3 w-3" />
                                  Pending
                                </Badge>
                              ) : (
                                <Badge variant="default">
                                  <CheckCircle className="mr-1 h-3 w-3" />
                                  Answered
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-500">
                              {question.timestamp.toLocaleDateString()} at {question.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-3">{question.question}</p>
                        {question.status === "pending" ? (
                          <div className="space-y-2">
                            <Textarea placeholder="Type your answer here..." className="min-h-20" />
                            <Button
                              size="sm"
                              onClick={() => handleAnswerQuestion(question.id, "Sample answer")}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Send Answer
                            </Button>
                          </div>
                        ) : (
                          <div className="bg-green-50 p-3 rounded-lg">
                            <p className="text-sm text-green-800">
                              <strong>Your Answer:</strong> {question.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
