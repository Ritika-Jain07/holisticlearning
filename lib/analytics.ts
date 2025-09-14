import { db } from "@/lib/firebase"
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore"

export interface StudentSession {
  id?: string
  studentId: string
  mentorId: string
  subject: string
  lessonId?: string
  startTime: Timestamp
  endTime?: Timestamp
  duration?: number // in minutes
  completed: boolean
  progress: number // 0-100
  createdAt: Timestamp
}

export interface LessonProgress {
  id?: string
  studentId: string
  lessonId: string
  mentorId: string
  subject: string
  status: "not_started" | "in_progress" | "completed"
  progress: number // 0-100
  timeSpent: number // in minutes
  lastAccessed: Timestamp
  completedAt?: Timestamp
  createdAt: Timestamp
}

export interface QuizResult {
  id?: string
  studentId: string
  quizId: string
  mentorId: string
  subject: string
  score: number // 0-100
  totalQuestions: number
  correctAnswers: number
  timeSpent: number // in minutes
  completedAt: Timestamp
  createdAt: Timestamp
}

export interface StudentAnalytics {
  studentId: string
  totalLessons: number
  completedLessons: number
  averageScore: number
  totalTimeSpent: number // in minutes
  streakDays: number
  lastActiveDate: Timestamp
  subjectProgress: Record<
    string,
    {
      completed: number
      total: number
      averageScore: number
      timeSpent: number
    }
  >
  weeklyActivity: Record<string, number> // date -> minutes spent
  monthlyProgress: Record<string, number> // month -> lessons completed
}

export interface MentorAnalytics {
  mentorId: string
  totalStudents: number
  activeStudents: number
  totalLessons: number
  averageStudentScore: number
  totalTeachingTime: number // in minutes
  studentEngagement: number // 0-100
  subjectStats: Record<
    string,
    {
      students: number
      lessons: number
      averageScore: number
      completionRate: number
    }
  >
  weeklyStats: Record<
    string,
    {
      activeStudents: number
      lessonsCompleted: number
      averageScore: number
    }
  >
}

export class AnalyticsService {
  // Student session tracking
  static async startSession(studentId: string, mentorId: string, subject: string, lessonId?: string): Promise<string> {
    const sessionData: Omit<StudentSession, "id"> = {
      studentId,
      mentorId,
      subject,
      lessonId,
      startTime: serverTimestamp() as Timestamp,
      completed: false,
      progress: 0,
      createdAt: serverTimestamp() as Timestamp,
    }

    const docRef = await addDoc(collection(db, "sessions"), sessionData)
    return docRef.id
  }

  static async endSession(sessionId: string, progress = 100): Promise<void> {
    const sessionRef = doc(db, "sessions", sessionId)
    const sessionDoc = await getDoc(sessionRef)

    if (sessionDoc.exists()) {
      const sessionData = sessionDoc.data() as StudentSession
      const startTime = sessionData.startTime.toDate()
      const endTime = new Date()
      const duration = Math.round((endTime.getTime() - startTime.getTime()) / (1000 * 60)) // minutes

      await updateDoc(sessionRef, {
        endTime: serverTimestamp(),
        duration,
        progress,
        completed: progress >= 100,
      })
    }
  }

  // Lesson progress tracking
  static async updateLessonProgress(
    studentId: string,
    lessonId: string,
    mentorId: string,
    subject: string,
    progress: number,
  ): Promise<void> {
    const progressQuery = query(
      collection(db, "lessonProgress"),
      where("studentId", "==", studentId),
      where("lessonId", "==", lessonId),
    )

    const existingDocs = await getDocs(progressQuery)

    if (existingDocs.empty) {
      // Create new progress record
      const progressData: Omit<LessonProgress, "id"> = {
        studentId,
        lessonId,
        mentorId,
        subject,
        status: progress >= 100 ? "completed" : progress > 0 ? "in_progress" : "not_started",
        progress,
        timeSpent: 0,
        lastAccessed: serverTimestamp() as Timestamp,
        completedAt: progress >= 100 ? (serverTimestamp() as Timestamp) : undefined,
        createdAt: serverTimestamp() as Timestamp,
      }

      await addDoc(collection(db, "lessonProgress"), progressData)
    } else {
      // Update existing progress
      const docRef = existingDocs.docs[0].ref
      const currentData = existingDocs.docs[0].data() as LessonProgress

      await updateDoc(docRef, {
        status: progress >= 100 ? "completed" : progress > 0 ? "in_progress" : "not_started",
        progress,
        timeSpent: currentData.timeSpent + 1, // Increment time spent
        lastAccessed: serverTimestamp(),
        completedAt: progress >= 100 ? serverTimestamp() : undefined,
      })
    }
  }

  // Quiz result tracking
  static async recordQuizResult(
    studentId: string,
    quizId: string,
    mentorId: string,
    subject: string,
    score: number,
    totalQuestions: number,
    correctAnswers: number,
    timeSpent: number,
  ): Promise<void> {
    const quizData: Omit<QuizResult, "id"> = {
      studentId,
      quizId,
      mentorId,
      subject,
      score,
      totalQuestions,
      correctAnswers,
      timeSpent,
      completedAt: serverTimestamp() as Timestamp,
      createdAt: serverTimestamp() as Timestamp,
    }

    await addDoc(collection(db, "quizResults"), quizData)
  }

  // Analytics retrieval functions
  static async getStudentAnalytics(studentId: string): Promise<StudentAnalytics> {
    // Get lesson progress
    const progressQuery = query(collection(db, "lessonProgress"), where("studentId", "==", studentId))
    const progressDocs = await getDocs(progressQuery)

    // Get quiz results
    const quizQuery = query(collection(db, "quizResults"), where("studentId", "==", studentId))
    const quizDocs = await getDocs(quizQuery)

    // Get sessions
    const sessionQuery = query(
      collection(db, "sessions"),
      where("studentId", "==", studentId),
      where("completed", "==", true),
    )
    const sessionDocs = await getDocs(sessionQuery)

    // Calculate analytics
    const totalLessons = progressDocs.size
    const completedLessons = progressDocs.docs.filter(
      (doc) => (doc.data() as LessonProgress).status === "completed",
    ).length

    const quizScores = quizDocs.docs.map((doc) => (doc.data() as QuizResult).score)
    const averageScore =
      quizScores.length > 0 ? quizScores.reduce((sum, score) => sum + score, 0) / quizScores.length : 0

    const totalTimeSpent = sessionDocs.docs.reduce((total, doc) => {
      const session = doc.data() as StudentSession
      return total + (session.duration || 0)
    }, 0)

    // Calculate subject progress
    const subjectProgress: Record<string, any> = {}
    progressDocs.docs.forEach((doc) => {
      const progress = doc.data() as LessonProgress
      if (!subjectProgress[progress.subject]) {
        subjectProgress[progress.subject] = {
          completed: 0,
          total: 0,
          averageScore: 0,
          timeSpent: 0,
        }
      }
      subjectProgress[progress.subject].total++
      if (progress.status === "completed") {
        subjectProgress[progress.subject].completed++
      }
      subjectProgress[progress.subject].timeSpent += progress.timeSpent
    })

    // Add quiz scores to subject progress
    quizDocs.docs.forEach((doc) => {
      const quiz = doc.data() as QuizResult
      if (subjectProgress[quiz.subject]) {
        subjectProgress[quiz.subject].averageScore = (subjectProgress[quiz.subject].averageScore + quiz.score) / 2
      }
    })

    return {
      studentId,
      totalLessons,
      completedLessons,
      averageScore,
      totalTimeSpent,
      streakDays: 0, // TODO: Calculate streak
      lastActiveDate: serverTimestamp() as Timestamp,
      subjectProgress,
      weeklyActivity: {}, // TODO: Calculate weekly activity
      monthlyProgress: {}, // TODO: Calculate monthly progress
    }
  }

  static async getMentorAnalytics(mentorId: string): Promise<MentorAnalytics> {
    // Get all sessions for this mentor
    const sessionQuery = query(collection(db, "sessions"), where("mentorId", "==", mentorId))
    const sessionDocs = await getDocs(sessionQuery)

    // Get all lesson progress for this mentor
    const progressQuery = query(collection(db, "lessonProgress"), where("mentorId", "==", mentorId))
    const progressDocs = await getDocs(progressQuery)

    // Get all quiz results for this mentor
    const quizQuery = query(collection(db, "quizResults"), where("mentorId", "==", mentorId))
    const quizDocs = await getDocs(quizQuery)

    // Calculate unique students
    const uniqueStudents = new Set(sessionDocs.docs.map((doc) => (doc.data() as StudentSession).studentId))

    // Calculate active students (last 7 days)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const activeStudents = new Set(
      sessionDocs.docs
        .filter((doc) => {
          const session = doc.data() as StudentSession
          return session.startTime.toDate() >= weekAgo
        })
        .map((doc) => (doc.data() as StudentSession).studentId),
    )

    const totalLessons = progressDocs.size
    const quizScores = quizDocs.docs.map((doc) => (doc.data() as QuizResult).score)
    const averageStudentScore =
      quizScores.length > 0 ? quizScores.reduce((sum, score) => sum + score, 0) / quizScores.length : 0

    const totalTeachingTime = sessionDocs.docs.reduce((total, doc) => {
      const session = doc.data() as StudentSession
      return total + (session.duration || 0)
    }, 0)

    return {
      mentorId,
      totalStudents: uniqueStudents.size,
      activeStudents: activeStudents.size,
      totalLessons,
      averageStudentScore,
      totalTeachingTime,
      studentEngagement: activeStudents.size > 0 ? (activeStudents.size / uniqueStudents.size) * 100 : 0,
      subjectStats: {}, // TODO: Calculate subject stats
      weeklyStats: {}, // TODO: Calculate weekly stats
    }
  }

  // Recent activity functions
  static async getRecentSessions(userId: string, isStudent = true, limit_count = 10) {
    const field = isStudent ? "studentId" : "mentorId"
    const sessionsQuery = query(
      collection(db, "sessions"),
      where(field, "==", userId),
      orderBy("startTime", "desc"),
      limit(limit_count),
    )

    const sessionDocs = await getDocs(sessionsQuery)
    return sessionDocs.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as StudentSession[]
  }

  static async getRecentQuizResults(studentId: string, limit_count = 5) {
    const quizQuery = query(
      collection(db, "quizResults"),
      where("studentId", "==", studentId),
      orderBy("completedAt", "desc"),
      limit(limit_count),
    )

    const quizDocs = await getDocs(quizQuery)
    return quizDocs.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as QuizResult[]
  }
}
