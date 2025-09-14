"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, BookOpen, CheckCircle, Lightbulb } from "lucide-react"
import type { Topic } from "./mentor-data"

interface SummaryGeneratorProps {
  topic: Topic
  onClose: () => void
}

export function SummaryGenerator({ topic, onClose }: SummaryGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [summary, setSummary] = useState<string | null>(null)

  const generateSummary = async () => {
    setIsGenerating(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate a contextual summary based on the topic
    const summaryText = `
**Key Learning Points:**

• **Main Concept**: ${topic.title} focuses on ${topic.description.toLowerCase()}

• **Age-Appropriate Approach**: This lesson is designed for ages ${topic.ageGroup} with ${topic.difficulty} level content

• **Core Takeaways**: 
  - Understanding the fundamental concepts through practical examples
  - Building confidence through step-by-step learning
  - Connecting new knowledge to real-world applications

• **Practice Suggestions**: 
  - Review the main concepts daily for 5-10 minutes
  - Try to explain what you learned to someone else
  - Look for examples of these concepts in your daily life

• **Next Steps**: Continue practicing these concepts and consider exploring related topics to deepen your understanding.

**Remember**: Learning is a journey, not a destination. Take your time and celebrate your progress!
    `

    setSummary(summaryText)
    setIsGenerating(false)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Lesson Summary
              </CardTitle>
              <CardDescription className="mt-2">
                {topic.title} - Ages {topic.ageGroup}
              </CardDescription>
            </div>
            <Badge variant="outline">{topic.difficulty}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!summary && !isGenerating && (
            <div className="text-center py-8">
              <Lightbulb className="h-12 w-12 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground mb-6">
                Generate a personalized summary of this lesson to help reinforce your learning.
              </p>
              <Button onClick={generateSummary} size="lg" className="rounded-xl">
                Generate Summary
              </Button>
            </div>
          )}

          {isGenerating && (
            <div className="text-center py-8">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Generating your personalized summary...</p>
            </div>
          )}

          {summary && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Summary Generated!</span>
              </div>
              <div className="prose prose-sm max-w-none bg-muted/30 p-4 rounded-lg">
                <div className="whitespace-pre-line text-sm leading-relaxed">{summary}</div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Close
            </Button>
            {summary && (
              <Button
                className="flex-1"
                onClick={() => {
                  // In a real app, this would save the summary or mark progress
                  console.log("Summary saved for:", topic.id)
                  onClose()
                }}
              >
                Save Summary
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
