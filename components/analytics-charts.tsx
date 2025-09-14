"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, BarChart3, PieChartIcon, Activity, Calendar, Users, Clock, Star } from "lucide-react"

// Sample data for charts
const weeklyProgressData = [
  { day: "Mon", lessons: 3, timeSpent: 45, score: 85 },
  { day: "Tue", lessons: 2, timeSpent: 30, score: 92 },
  { day: "Wed", lessons: 4, timeSpent: 60, score: 78 },
  { day: "Thu", lessons: 1, timeSpent: 20, score: 95 },
  { day: "Fri", lessons: 3, timeSpent: 50, score: 88 },
  { day: "Sat", lessons: 5, timeSpent: 75, score: 82 },
  { day: "Sun", lessons: 2, timeSpent: 35, score: 90 },
]

const monthlyData = [
  { month: "Jan", completed: 12, started: 15, score: 85 },
  { month: "Feb", completed: 18, started: 20, score: 88 },
  { month: "Mar", completed: 22, started: 25, score: 92 },
  { month: "Apr", completed: 16, started: 18, score: 87 },
  { month: "May", completed: 25, started: 28, score: 90 },
  { month: "Jun", completed: 20, started: 22, score: 89 },
]

const subjectDistribution = [
  { name: "Science", value: 25, color: "#0891b2" },
  { name: "Math", value: 20, color: "#2563eb" },
  { name: "Literature", value: 15, color: "#4f46e5" },
  { name: "History", value: 12, color: "#f59e0b" },
  { name: "Arts", value: 10, color: "#e11d48" },
  { name: "Coding", value: 10, color: "#0891b2" },
  { name: "Finance", value: 8, color: "#059669" },
]

const learningStreakData = [
  { week: "Week 1", streak: 3 },
  { week: "Week 2", streak: 5 },
  { week: "Week 3", streak: 7 },
  { week: "Week 4", streak: 4 },
  { week: "Week 5", streak: 9 },
  { week: "Week 6", streak: 12 },
  { week: "Week 7", streak: 8 },
  { week: "Week 8", streak: 15 },
]

const mentorStudentData = [
  { month: "Jan", activeStudents: 45, newStudents: 8, completionRate: 78 },
  { month: "Feb", activeStudents: 52, newStudents: 12, completionRate: 82 },
  { month: "Mar", activeStudents: 48, newStudents: 6, completionRate: 85 },
  { month: "Apr", activeStudents: 55, newStudents: 15, completionRate: 80 },
  { month: "May", activeStudents: 62, newStudents: 18, completionRate: 88 },
  { month: "Jun", activeStudents: 58, newStudents: 10, completionRate: 90 },
]

interface StudentAnalyticsChartsProps {
  className?: string
}

export function StudentAnalyticsCharts({ className }: StudentAnalyticsChartsProps) {
  return (
    <div className={`grid gap-6 ${className}`}>
      {/* Weekly Progress Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Weekly Learning Progress
          </CardTitle>
          <CardDescription>Your daily learning activity and performance over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyProgressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="lessons" fill="#0891b2" name="Lessons Completed" />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="score"
                stroke="#e11d48"
                strokeWidth={3}
                name="Average Score %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Monthly Completion Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="completed"
                  stackId="1"
                  stroke="#0891b2"
                  fill="#0891b2"
                  fillOpacity={0.6}
                />
                <Area type="monotone" dataKey="started" stackId="2" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChartIcon className="h-5 w-5" />
              Subject Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={subjectDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subjectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Learning Streak */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Learning Streak Progress
          </CardTitle>
          <CardDescription>Your consistency in maintaining daily learning habits</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={learningStreakData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="streak" stroke="#059669" fill="#059669" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}

interface MentorAnalyticsChartsProps {
  className?: string
}

export function MentorAnalyticsCharts({ className }: MentorAnalyticsChartsProps) {
  return (
    <div className={`grid gap-6 ${className}`}>
      {/* Student Engagement Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Student Engagement Trends
          </CardTitle>
          <CardDescription>Track active students and completion rates over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mentorStudentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="activeStudents" fill="#0891b2" name="Active Students" />
              <Bar yAxisId="left" dataKey="newStudents" fill="#059669" name="New Students" />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="completionRate"
                stroke="#e11d48"
                strokeWidth={3}
                name="Completion Rate %"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Student Performance Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={[
                  { range: "90-100%", students: 25 },
                  { range: "80-89%", students: 35 },
                  { range: "70-79%", students: 28 },
                  { range: "60-69%", students: 15 },
                  { range: "Below 60%", students: 8 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Teaching Time Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Science", value: 120, color: "#0891b2" },
                    { name: "Math", value: 95, color: "#2563eb" },
                    { name: "Literature", value: 80, color: "#4f46e5" },
                    { name: "History", value: 65, color: "#f59e0b" },
                    { name: "Arts", value: 45, color: "#e11d48" },
                    { name: "Other", value: 35, color: "#059669" },
                  ]}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                >
                  {subjectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} hours`, "Teaching Time"]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Activity Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Weekly Activity Overview
          </CardTitle>
          <CardDescription>Student activity patterns throughout the week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
              <div key={day} className="text-center">
                <div className="text-sm font-medium text-gray-600 mb-2">{day}</div>
                <div className="space-y-1">
                  {[1, 2, 3, 4].map((hour) => {
                    const intensity = Math.random()
                    return (
                      <div
                        key={hour}
                        className={`h-4 rounded ${
                          intensity > 0.7
                            ? "bg-teal-600"
                            : intensity > 0.4
                              ? "bg-teal-400"
                              : intensity > 0.2
                                ? "bg-teal-200"
                                : "bg-gray-100"
                        }`}
                        title={`${day} ${hour * 6}:00 - Activity: ${Math.round(intensity * 100)}%`}
                      />
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
            <span>Less active</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-gray-100 rounded"></div>
              <div className="w-3 h-3 bg-teal-200 rounded"></div>
              <div className="w-3 h-3 bg-teal-400 rounded"></div>
              <div className="w-3 h-3 bg-teal-600 rounded"></div>
            </div>
            <span>More active</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Real-time metrics component
interface RealTimeMetricsProps {
  userType: "student" | "mentor"
  className?: string
}

export function RealTimeMetrics({ userType, className }: RealTimeMetricsProps) {
  const studentMetrics = [
    { label: "Current Streak", value: "7 days", change: "+2", trend: "up" },
    { label: "Today's Progress", value: "3 lessons", change: "+1", trend: "up" },
    { label: "Weekly Score", value: "88%", change: "+5%", trend: "up" },
    { label: "Time Studied", value: "2.5 hours", change: "+30min", trend: "up" },
  ]

  const mentorMetrics = [
    { label: "Active Students", value: "142", change: "+8", trend: "up" },
    { label: "Avg Completion", value: "85%", change: "+3%", trend: "up" },
    { label: "Questions Pending", value: "5", change: "-2", trend: "down" },
    { label: "Teaching Hours", value: "24.5h", change: "+4.2h", trend: "up" },
  ]

  const metrics = userType === "student" ? studentMetrics : mentorMetrics

  return (
    <div className={`grid md:grid-cols-4 gap-4 ${className}`}>
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardContent className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
              </div>
              <Badge
                variant={metric.trend === "up" ? "default" : "secondary"}
                className={metric.trend === "up" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
              >
                {metric.change}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
