"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Clock, Eye } from "lucide-react"

interface Video {
  id: string
  title: string
  description: string
  duration: string
  views: string
  category: string
}

interface YouTubePlayerProps {
  mentorId: string
  subject: string
  ageGroup: "5-8" | "9-12" | "13-15" | "16-18"
}

const educationalVideos: Record<string, Video[]> = {
  ishan: [
    {
      id: "1",
      title: "Math Made Easy - Basic Algebra for Beginners",
      description: "Learn algebra fundamentals with simple examples and step-by-step solutions",
      duration: "15:32",
      views: "2.3M",
      category: "Math",
    },
    {
      id: "2",
      title: "Science Experiments You Can Do at Home",
      description: "Fun and safe science experiments using household items",
      duration: "12:45",
      views: "1.8M",
      category: "Science",
    },
    {
      id: "3",
      title: "Physics Concepts - Motion and Forces Explained",
      description: "Understanding Newton's laws through real-world examples",
      duration: "18:20",
      views: "1.2M",
      category: "Science",
    },
    {
      id: "4",
      title: "Advanced Mathematics - Calculus Basics",
      description: "Introduction to derivatives and limits for high school students",
      duration: "22:15",
      views: "950K",
      category: "Math",
    },
  ],
  nandani: [
    {
      id: "5",
      title: "Meditation for Students - 10 Minute Daily Practice",
      description: "Simple meditation techniques to improve focus and reduce stress",
      duration: "10:30",
      views: "1.5M",
      category: "Spirituality",
    },
    {
      id: "6",
      title: "Inner Peace for Young Minds",
      description: "Spiritual teachings adapted for students and young adults",
      duration: "16:45",
      views: "800K",
      category: "Spirituality",
    },
    {
      id: "7",
      title: "Money Management for Teenagers",
      description: "Essential financial literacy skills every teen should know",
      duration: "14:20",
      views: "1.1M",
      category: "Finance",
    },
    {
      id: "8",
      title: "Budgeting Basics - Your First Budget Plan",
      description: "Step-by-step guide to creating and maintaining a personal budget",
      duration: "13:55",
      views: "750K",
      category: "Finance",
    },
  ],
}

export function YouTubePlayer({ mentorId, subject, ageGroup }: YouTubePlayerProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  const videos = educationalVideos[mentorId] || []

  // Filter videos based on subject and age group
  const filteredVideos = videos.filter((video) => {
    if (subject === "science" || subject === "math") {
      return video.category === "Math" || video.category === "Science"
    }
    if (subject === "spirituality") {
      return video.category === "Spirituality"
    }
    if (subject === "finance") {
      return video.category === "Finance"
    }
    return true
  })

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video)
  }

  const handleCloseVideo = () => {
    setSelectedVideo(null)
  }

  if (mentorId !== "ishan" && mentorId !== "nandani") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Video Lessons
          </CardTitle>
          <CardDescription>Educational content from your mentor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Play className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Video content coming soon</p>
              <p className="text-sm text-gray-500 mt-1">Stay tuned for educational videos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Video Player */}
      {selectedVideo && (
        <Card className="border-2 border-teal-200">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-xl">{selectedVideo.title}</CardTitle>
                <CardDescription className="mt-2">{selectedVideo.description}</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={handleCloseVideo}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-teal-500/20 to-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <div className="text-center">
                <Play className="h-16 w-16 text-teal-600 mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-700">Educational Content</p>
                <p className="text-sm text-gray-600 mt-2">Video content will be available soon</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{selectedVideo.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                <span>{selectedVideo.views} views</span>
              </div>
              <Badge variant="secondary">{selectedVideo.category}</Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Video Library */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            {mentorId === "ishan" ? "Ishan Sharma's" : "Nandani Agrawal's"} Video Library
          </CardTitle>
          <CardDescription>
            {mentorId === "ishan"
              ? "Educational videos covering Science & Math concepts"
              : "Educational videos on Spirituality & Finance"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {filteredVideos.map((video) => (
              <Card
                key={video.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                onClick={() => handleVideoSelect(video)}
              >
                <CardContent className="p-4">
                  <div className="aspect-video bg-gray-200 rounded-lg mb-3 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-purple-500/20 flex items-center justify-center">
                      <div className="bg-black/50 rounded-full p-3">
                        <Play className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{video.title}</h3>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{video.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Eye className="h-3 w-3" />
                      <span>{video.views}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {video.category}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-8">
              <Play className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No videos available for this subject yet</p>
              <p className="text-sm text-gray-500 mt-1">Check back soon for new content!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
