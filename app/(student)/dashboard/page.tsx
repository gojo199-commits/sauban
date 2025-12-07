'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatsCard } from '@/components/StatsCard'
import { PerformanceChart } from '@/components/PerformanceChart'
import {
    BookOpen,
    Target,
    Clock,
    AlertTriangle,
    TrendingUp,
    CheckCircle,
    XCircle,
    ArrowRight,
    Loader2
} from 'lucide-react'

interface DashboardData {
    user: {
        name: string
        email: string
        cgpa: number | null
        branch: string | null
        skills: string[]
    }
    stats: {
        totalQuestions: number
        questionsAttempted: number
        correctAnswers: number
        averageTime: number
        accuracy: number
        weakTopics: string[]
        strongTopics: string[]
    }
    recentAttempts: Array<{
        id: string
        question: string
        topic: string
        isCorrect: boolean
        timeTaken: number
        attemptedAt: string
    }>
    applications: Array<{
        id: string
        jobTitle: string
        company: string
        status: string
        matchScore: number | null
        appliedAt: string
    }>
}

export default function StudentDashboard() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [data, setData] = useState<DashboardData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    useEffect(() => {
        async function fetchDashboard() {
            try {
                const res = await fetch('/api/student/dashboard')
                if (res.ok) {
                    const dashboardData = await res.json()
                    setData(dashboardData)
                }
            } catch (error) {
                console.error('Failed to fetch dashboard:', error)
            } finally {
                setIsLoading(false)
            }
        }

        if (status === 'authenticated') {
            fetchDashboard()
        }
    }, [status])

    if (status === 'loading' || isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
            </div>
        )
    }

    if (!data) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="p-12 text-center">
                        <p className="text-slate-600">Failed to load dashboard data.</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    const performanceData = [
        { date: 'Mon', correct: 8, incorrect: 2, total: 10 },
        { date: 'Tue', correct: 12, incorrect: 3, total: 15 },
        { date: 'Wed', correct: 6, incorrect: 4, total: 10 },
        { date: 'Thu', correct: 15, incorrect: 5, total: 20 },
        { date: 'Fri', correct: 10, incorrect: 2, total: 12 },
        { date: 'Sat', correct: 8, incorrect: 1, total: 9 },
        { date: 'Sun', correct: 5, incorrect: 0, total: 5 },
    ]

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Welcome back, {session?.user?.name?.split(' ')[0] || 'Student'}! 👋
                </h1>
                <p className="text-slate-600 mt-1">
                    Here&apos;s your preparation progress at a glance
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Questions Attempted"
                    value={data.stats.questionsAttempted}
                    subtitle={`of ${data.stats.totalQuestions} total`}
                    icon={BookOpen}
                />
                <StatsCard
                    title="Overall Accuracy"
                    value={`${data.stats.accuracy}%`}
                    trend={{ value: 5, isPositive: true }}
                    icon={Target}
                />
                <StatsCard
                    title="Average Time"
                    value={`${data.stats.averageTime}s`}
                    subtitle="per question"
                    icon={Clock}
                />
                <StatsCard
                    title="Weak Topics"
                    value={data.stats.weakTopics.length}
                    subtitle="need attention"
                    icon={AlertTriangle}
                />
            </div>

            {/* Performance Chart */}
            <div className="mb-8">
                <PerformanceChart data={performanceData} title="Your Weekly Performance" />
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Weak Topics */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Topics to Focus On
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {data.stats.weakTopics.length > 0 ? (
                            <div className="space-y-3">
                                {data.stats.weakTopics.map((topic, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                                        <span className="text-sm font-medium text-amber-900">{topic}</span>
                                        <Badge variant="warning">Needs Practice</Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <TrendingUp className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                                <p className="text-slate-600">Great job! No weak topics detected.</p>
                            </div>
                        )}
                        <Link href="/practice" className="block mt-4">
                            <Button className="w-full" variant="secondary">
                                Start Practicing
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-medium">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {data.recentAttempts.length > 0 ? (
                            <div className="space-y-3">
                                {data.recentAttempts.map((attempt) => (
                                    <div key={attempt.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                                        <div className={`mt-0.5 ${attempt.isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>
                                            {attempt.isCorrect ? (
                                                <CheckCircle className="h-5 w-5" />
                                            ) : (
                                                <XCircle className="h-5 w-5" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-slate-900 truncate">{attempt.question}</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Badge variant="default">{attempt.topic}</Badge>
                                                <span className="text-xs text-slate-500">{attempt.timeTaken}s</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                                <p className="text-slate-600">No recent activity. Start practicing!</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* CTA */}
            <div className="mt-8">
                <Card className="bg-gradient-to-r from-slate-800 to-slate-700 text-white">
                    <CardContent className="p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Ready to practice?</h3>
                            <p className="text-slate-300">
                                Continue building your skills with personalized questions
                            </p>
                        </div>
                        <Link href="/practice">
                            <Button className="bg-white text-slate-900 hover:bg-slate-100 px-8">
                                Start Practice Session
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
