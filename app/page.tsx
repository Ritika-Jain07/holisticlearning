"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Heart, ArrowRight, Sparkles, Users, Target, LogIn, LogOut, User } from "lucide-react"
import { useAuth } from "@/components/auth-context"
import { Chatbot } from "@/components/chatbot"

const mentors = [
  {
    id: "ishan",
    name: "Ishan Sharma",
    emoji: "📘",
    specialty: "Science & Math",
    tagline: "Master concepts with clarity and confidence",
    description:
      "Learn from Ishan's proven teaching methods that make complex science and math concepts simple and engaging for students of all ages.",
    color: "bg-teal-600",
    textColor: "text-white",
    icon: BookOpen,
    image: "/placeholder-pnoxe.png",
    videos: [],
  },
  {
    id: "nandani",
    name: "Nandani Agrawal",
    emoji: "🌿",
    specialty: "Spirituality & Finance",
    tagline: "Discover inner peace and financial wisdom",
    description:
      "Inspired by Brahma Kumaris teachings, Nandani guides students through mindfulness practices and financial literacy for holistic growth.",
    color: "bg-sky-600",
    textColor: "text-white",
    icon: Heart,
    image: "/placeholder-9ta45.png",
    videos: [],
  },
  {
    id: "mira",
    name: "Mira Kapoor",
    emoji: "📖",
    specialty: "History & Civics",
    tagline: "Explore the past to understand the present",
    description:
      "Journey through time with Mira as she brings history to life and helps you understand how the past shapes our world today.",
    color: "bg-purple-600",
    textColor: "text-white",
    icon: BookOpen,
    image: "/placeholder-zx241.png",
    videos: [],
  },
  {
    id: "rahul",
    name: "Rahul Sen",
    emoji: "✍️",
    specialty: "Literature & Creative Writing",
    tagline: "Unleash the power of words and imagination",
    description:
      "Discover the magic of storytelling and creative expression with Rahul, who helps students develop their writing skills and love for literature.",
    color: "bg-indigo-600",
    textColor: "text-white",
    icon: BookOpen,
    image: "/placeholder-pnoxe.png",
    videos: [],
  },
  {
    id: "ananya",
    name: "Ananya Das",
    emoji: "🎨",
    specialty: "Arts & Music",
    tagline: "Express yourself through creativity and rhythm",
    description:
      "Explore the world of visual arts and music with Ananya, who helps students discover their creative talents and artistic expression.",
    color: "bg-rose-600",
    textColor: "text-white",
    icon: Heart,
    image: "/placeholder-9ta45.png",
    videos: [],
  },
  {
    id: "aryan",
    name: "Aryan Verma",
    emoji: "💻",
    specialty: "Coding & Tech",
    tagline: "Build the future with code and technology",
    description:
      "Learn programming, web development, and technology skills with Aryan, who makes coding accessible and fun for all ages.",
    color: "bg-cyan-600",
    textColor: "text-white",
    icon: BookOpen,
    image: "/placeholder-zx241.png",
    videos: [],
  },
]

const features = [
  {
    icon: Users,
    title: "Expert Virtual Mentors",
    description: "Learn from specialized mentors who understand your age and learning style",
    color: "bg-teal-600",
  },
  {
    icon: Target,
    title: "Age-Appropriate Content",
    description: "Lessons tailored specifically for students aged 5-18 with progressive difficulty",
    color: "bg-sky-600",
  },
  {
    icon: Sparkles,
    title: "Interactive Learning",
    description: "Engage with quizzes, activities, and daily habits that make learning stick",
    color: "bg-pink-600",
  },
]

export default function HomePage() {
  const [selectedMentor, setSelectedMentor] = useState<string | null>(null)
  const router = useRouter()
  const { user, userProfile, logout } = useAuth()

  const handleMentorSelect = (mentorId: string) => {
    setSelectedMentor(mentorId)
    router.push(`/mentor/${mentorId}`)
  }

  const handleLogin = () => {
    router.push("/login")
  }

  const handleLogout = async () => {
    await logout()
  }

  const handleDashboard = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-yellow-300 to-pink-400">
      <nav className="px-4 py-4">
        <div className="container mx-auto max-w-6xl flex justify-between items-center">
          <div className="text-2xl font-bold text-white drop-shadow-lg">Holistic Learning Hub</div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                  onClick={handleDashboard}
                >
                  <User className="mr-2 h-4 w-4" />
                  Dashboard
                </Button>
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                onClick={handleLogin}
              >
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Button>
            )}
          </div>
        </div>
      </nav>

      <section className="relative px-4 py-16 md:py-24 lg:py-32">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <Badge variant="secondary" className="px-6 py-3 text-sm font-medium bg-white/90 text-gray-800 shadow-lg">
                For Students Aged 5-18
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight text-white drop-shadow-lg">
                Learn Smarter. <span className="text-yellow-200">Grow Wiser.</span>{" "}
                <span className="text-pink-200">Dream Bigger.</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto text-pretty drop-shadow">
                Academics + Spirituality + Money Sense in one place. Join thousands of students on a holistic learning
                journey with our expert mentors.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="px-8 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 bg-white text-gray-800 hover:bg-gray-50"
                onClick={() => document.getElementById("mentors")?.scrollIntoView({ behavior: "smooth" })}
              >
                Meet Your Mentors
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg font-semibold rounded-2xl border-2 border-white/50 hover:bg-white/10 bg-white/5 text-white backdrop-blur-sm"
                onClick={() => document.getElementById("mentors")?.scrollIntoView({ behavior: "smooth" })}
              >
                Start Learning
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div
          className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full animate-float"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-16 h-16 bg-yellow-300/30 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-300/30 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-40 right-1/3 w-14 h-14 bg-purple-300/30 rounded-full animate-float"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </section>

      <section className="px-4 py-16 bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Why Choose Holistic Learning?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our unique approach combines academic excellence with personal development and practical life skills.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardHeader>
                  <div
                    className={`mx-auto w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-gray-800">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="mentors" className="px-4 py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Meet Your Mentors</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Each mentor specializes in different areas of growth, providing personalized guidance for your learning
                journey.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map((mentor, index) => (
              <Card
                key={mentor.id}
                style={{
                  backgroundColor:
                    mentor.id === "ishan"
                      ? "#0891b2"
                      : mentor.id === "nandani"
                        ? "#0284c7"
                        : mentor.id === "mira"
                          ? "#9333ea"
                          : mentor.id === "rahul"
                            ? "#4f46e5"
                            : mentor.id === "ananya"
                              ? "#e11d48"
                              : "#0891b2",
                }}
                className={`transition-all duration-300 hover:shadow-2xl hover:-translate-y-3 cursor-pointer border-0 shadow-xl animate-fade-in-up overflow-hidden`}
                onClick={() => handleMentorSelect(mentor.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="relative mx-auto mb-4">
                    <img
                      src={mentor.image || "/placeholder.svg"}
                      alt={mentor.name}
                      className="w-24 h-24 rounded-full border-4 border-white/50 shadow-lg animate-bounce-gentle"
                      style={{ animationDelay: `${index * 0.5}s` }}
                    />
                    <div
                      className="absolute -bottom-2 -right-2 text-3xl animate-bounce-gentle"
                      style={{ animationDelay: `${index * 0.3}s` }}
                    >
                      {mentor.emoji}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white drop-shadow-sm">{mentor.name}</CardTitle>
                  <Badge
                    variant="outline"
                    className="mx-auto w-fit bg-black/30 text-white border-white/50 backdrop-blur-sm"
                  >
                    {mentor.specialty}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="font-semibold text-lg text-white drop-shadow-sm">{mentor.tagline}</p>
                  <CardDescription className="text-base leading-relaxed text-white drop-shadow-sm">
                    {mentor.description}
                  </CardDescription>

                  <Button
                    className="w-full mt-6 rounded-2xl font-semibold py-6 hover:shadow-lg transition-all duration-200 bg-black/30 hover:bg-black/40 text-white border border-white/30 backdrop-blur-sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleMentorSelect(mentor.id)
                    }}
                  >
                    <mentor.icon className="mr-2 h-5 w-5" />
                    Learn with me
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Ready to Start Your Learning Journey?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of students who are already learning smarter, growing wiser, and dreaming bigger.
            </p>
            <button
              style={{
                backgroundColor: "#0d9488",
                color: "white",
                padding: "1.5rem 3rem",
                fontSize: "1.125rem",
                fontWeight: "600",
                borderRadius: "1rem",
                border: "none",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                transform: "translateY(0)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#0f766e"
                e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.4)"
                e.currentTarget.style.transform = "translateY(-0.5rem)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#0d9488"
                e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                e.currentTarget.style.transform = "translateY(0)"
              }}
              onClick={() => document.getElementById("mentors")?.scrollIntoView({ behavior: "smooth" })}
            >
              Choose Your Mentor
              <Sparkles className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <Chatbot />
    </div>
  )
}
