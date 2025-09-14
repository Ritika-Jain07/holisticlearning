"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Brain, Trophy, RotateCcw, ArrowRight } from "lucide-react"
import type { Topic } from "./mentor-data"

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface QuizSystemProps {
  topic: Topic
  onClose: () => void
}

// Generate quiz questions based on topic content
const generateQuizQuestions = (topic: Topic): QuizQuestion[] => {
  const baseQuestions: Record<string, QuizQuestion[]> = {
    "basic-math": [
      {
        id: "1",
        question: "What is 5 + 3?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2,
        explanation: "5 + 3 = 8. When we add numbers, we combine them together!",
      },
      {
        id: "2",
        question: "If you have 10 apples and eat 4, how many are left?",
        options: ["5", "6", "7", "14"],
        correctAnswer: 1,
        explanation: "10 - 4 = 6. Subtraction helps us find what's left after taking some away.",
      },
      {
        id: "3",
        question: "Which number comes after 15?",
        options: ["14", "16", "17", "13"],
        correctAnswer: 1,
        explanation: "Numbers follow a pattern: 14, 15, 16, 17... Each number is one more than the previous.",
      },
    ],
    "breathing-basics": [
      {
        id: "1",
        question: "What should you do when you feel worried or scared?",
        options: ["Hold your breath", "Take slow, deep breaths", "Breathe very fast", "Stop breathing"],
        correctAnswer: 1,
        explanation: "Taking slow, deep breaths helps calm our body and mind when we feel worried.",
      },
      {
        id: "2",
        question: "In balloon breathing, what do we imagine?",
        options: ["Flying away", "Inflating a balloon in our belly", "Popping balloons", "Holding balloons"],
        correctAnswer: 1,
        explanation: "We imagine our belly is like a balloon that slowly fills with air and then gently deflates.",
      },
      {
        id: "3",
        question: "How long should we breathe in during flower breathing?",
        options: ["Very quickly", "As fast as possible", "Slowly and gently", "While holding our breath"],
        correctAnswer: 2,
        explanation: "We breathe in slowly and gently, like smelling a beautiful flower.",
      },
    ],
    "money-basics": [
      {
        id: "1",
        question: "What do we use money for?",
        options: ["Only for toys", "To get things we need and want", "Just for candy", "Only for games"],
        correctAnswer: 1,
        explanation: "Money helps us get both things we need (like food) and things we want (like toys).",
      },
      {
        id: "2",
        question: "What happens when we save money?",
        options: ["It disappears", "We can buy bigger things later", "It becomes less", "Nothing happens"],
        correctAnswer: 1,
        explanation: "When we save money, it adds up so we can buy bigger or more special things later!",
      },
      {
        id: "3",
        question: "Where does money come from?",
        options: ["Trees", "Work and helping others", "The sky", "Magic"],
        correctAnswer: 1,
        explanation: "People earn money by working and helping others with different jobs.",
      },
    ],
  }

  // Return questions for the specific topic, or generate generic ones
  return (
    baseQuestions[topic.id] || [
      {
        id: "1",
        question: `What is the main focus of "${topic.title}"?`,
        options: [
          "Learning through play and exploration",
          "Memorizing facts without understanding",
          "Competing with others",
          "Avoiding challenges",
        ],
        correctAnswer: 0,
        explanation: `${topic.title} focuses on ${topic.description.toLowerCase()}`,
      },
      {
        id: "2",
        question: `This lesson is designed for which age group?`,
        options: ["Ages 3-5", `Ages ${topic.ageGroup}`, "Ages 18-25", "All ages equally"],
        correctAnswer: 1,
        explanation: `This lesson is specifically designed for students aged ${topic.ageGroup}.`,
      },
      {
        id: "3",
        question: `What difficulty level is this lesson?`,
        options: ["Expert", "Advanced", topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1), "Master"],
        correctAnswer: 2,
        explanation: `This lesson is at the ${topic.difficulty} level, perfect for building understanding step by step.`,
      },
    ]
  )
}

export function QuizSystem({ topic, onClose }: QuizSystemProps) {
  const [questions] = useState<QuizQuestion[]>(() => generateQuizQuestions(topic))
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false))
  const [quizCompleted, setQuizCompleted] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    setShowResult(true)

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1)
    }

    const newAnsweredQuestions = [...answeredQuestions]
    newAnsweredQuestions[currentQuestionIndex] = true
    setAnsweredQuestions(newAnsweredQuestions)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Array(questions.length).fill(false))
    setQuizCompleted(false)
  }

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 80) return "Excellent work! You really understand this topic!"
    if (percentage >= 60) return "Good job! You're getting the hang of it!"
    if (percentage >= 40) return "Nice try! Review the lesson and try again!"
    return "Keep practicing! Learning takes time and that's okay!"
  }

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-blue-600"
    if (percentage >= 40) return "text-amber-600"
    return "text-orange-600"
  }

  if (quizCompleted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
            <CardDescription>Great job on completing the quiz for "{topic.title}"</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2 text-primary">
                {score}/{questions.length}
              </div>
              <p className={`text-lg font-medium ${getScoreColor()}`}>{getScoreMessage()}</p>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">What you learned:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {topic.description} This quiz helped reinforce the key concepts and check your understanding.
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleRestartQuiz} variant="outline" className="flex-1 bg-transparent">
                <RotateCcw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
              <Button onClick={onClose} className="flex-1">
                Continue Learning
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Quiz: {topic.title}
              </CardTitle>
              <CardDescription>
                Question {currentQuestionIndex + 1} of {questions.length}
              </CardDescription>
            </div>
            <Badge variant="outline">Ages {topic.ageGroup}</Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4 leading-relaxed">{currentQuestion.question}</h3>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 bg-transparent"

                if (showResult) {
                  if (index === currentQuestion.correctAnswer) {
                    buttonClass += " border-green-500 bg-green-50 text-green-700"
                  } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                    buttonClass += " border-red-500 bg-red-50 text-red-700"
                  } else {
                    buttonClass += " border-muted bg-muted/30 text-muted-foreground"
                  }
                } else {
                  if (selectedAnswer === index) {
                    buttonClass += " border-primary bg-primary/10 text-primary"
                  } else {
                    buttonClass += " border-muted hover:border-primary/50 hover:bg-primary/5"
                  }
                }

                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className={buttonClass}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0">
                        {showResult && index === currentQuestion.correctAnswer && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                        {showResult && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                        {!showResult && selectedAnswer === index && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>

          {showResult && (
            <div className="bg-muted/30 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p
                    className={`font-medium mb-1 ${
                      selectedAnswer === currentQuestion.correctAnswer ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Not quite right"}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button onClick={onClose} variant="outline" className="bg-transparent">
              Close Quiz
            </Button>
            {!showResult ? (
              <Button onClick={handleSubmitAnswer} disabled={selectedAnswer === null} className="flex-1">
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className="flex-1">
                {currentQuestionIndex < questions.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  "Finish Quiz"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
