'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { StatsCard } from '@/components/StatsCard'
import { PerformanceChart, TopicAccuracyChart, AccuracyPieChart } from '@/components/PerformanceChart'
import {
    Target,
    Clock,
    CheckCircle,
    XCircle,
    Loader2,
    TrendingUp,
    BookOpen
} from 'lucide-react'
import Link from 'next/link'

interface PerformanceData {
    performanceData: Array<{
        date: string
        correct: number
        incorrect: number
        total: number
    }>
    topicPerformance: Array<{
        topic: string
        accuracy: number
        attempted: number
    }>
    difficultyPerformance: Array<{
        difficulty: string
        accuracy: number
        attempted: number
    }>
    summary: {
        totalAttempts: number
        totalCorrect: number
        totalIncorrect: number
        overallAccuracy: number
        averageTime: number
    }
}

export default function PerformancePage() {
    const { status } = useSession()
    const router = useRouter()
    const [data, setData] = useState<PerformanceData | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    useEffect(() => {
        async function fetchPerformance() {
            try {
                const res = await fetch('/api/student/performance')
                if (res.ok) {
                    const performanceData = await res.json()
                    setData(performanceData)
                }
            } catch (error) {
                console.error('Failed to fetch performance:', error)
            } finally {
                setIsLoading(false)
            }
        }

        if (status === 'authenticated') {
            fetchPerformance()
        }
    }, [status])

    if (status === 'loading' || isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
            </div>
        )
    }

    if (!data || data.summary.totalAttempts === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="p-12 text-center">
                        <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">
                            No performance data yet
                        </h3>
                        <p className="text-slate-600 mb-6">
                            Start practicing questions to see your performance analytics here.
                        </p>
                        <Link href="/practice">
                            <Button>Start Practicing</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Performance Analytics</h1>
                <p className="text-slate-600 mt-1">
                    Track your progress and identify areas for improvement
                </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Total Attempts"
                    value={data.summary.totalAttempts}
                    icon={BookOpen}
                />
                <StatsCard
                    title="Overall Accuracy"
                    value={`${data.summary.overallAccuracy}%`}
                    icon={Target}
                />
                <StatsCard
                    title="Correct Answers"
                    value={data.summary.totalCorrect}
                    icon={CheckCircle}
                />
                <StatsCard
                    title="Avg. Time"
                    value={`${data.summary.averageTime}s`}
                    icon={Clock}
                />
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <PerformanceChart
                    data={data.performanceData}
                    title="Performance Trend (Last 30 Days)"
                />
                <AccuracyPieChart
                    correct={data.summary.totalCorrect}
                    incorrect={data.summary.totalIncorrect}
                />
            </div>

            {/* Topic Performance */}
            <div className="mb-8">
                <TopicAccuracyChart
                    data={data.topicPerformance}
                    title="Topic-wise Performance"
                />
            </div>

            {/* Detailed Topic Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base font-medium">Detailed Topic Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-200">
                                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Topic</th>
                                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Attempted</th>
                                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Accuracy</th>
                                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Status</th>
                                    <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.topicPerformance.map((topic, index) => (
                                    <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-slate-100 rounded-lg">
                                                    <BookOpen className="h-4 w-4 text-slate-600" />
                                                </div>
                                                <span className="font-medium text-slate-900">{topic.topic}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-center text-slate-600">
                                            {topic.attempted}
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${topic.accuracy >= 70
                                                                ? 'bg-emerald-500'
                                                                : topic.accuracy >= 50
                                                                    ? 'bg-amber-500'
                                                                    : 'bg-red-500'
                                                            }`}
                                                        style={{ width: `${topic.accuracy}%` }}
                                                    />
                                                </div>
                                                <span className="text-sm font-medium text-slate-700 w-12">
                                                    {topic.accuracy}%
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-center">
                                            <Badge
                                                variant={
                                                    topic.accuracy >= 70
                                                        ? 'success'
                                                        : topic.accuracy >= 50
                                                            ? 'warning'
                                                            : 'danger'
                                                }
                                            >
                                                {topic.accuracy >= 70 ? 'Strong' : topic.accuracy >= 50 ? 'Average' : 'Weak'}
                                            </Badge>
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <Link href="/practice">
                                                <Button variant="ghost" size="sm">
                                                    Practice
                                                </Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            {/* Difficulty Breakdown */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle className="text-base font-medium">Performance by Difficulty</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {data.difficultyPerformance.map((diff) => (
                            <div
                                key={diff.difficulty}
                                className={`p-4 rounded-lg ${diff.difficulty === 'EASY'
                                        ? 'bg-emerald-50'
                                        : diff.difficulty === 'MEDIUM'
                                            ? 'bg-amber-50'
                                            : 'bg-red-50'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className={`font-medium ${diff.difficulty === 'EASY'
                                            ? 'text-emerald-700'
                                            : diff.difficulty === 'MEDIUM'
                                                ? 'text-amber-700'
                                                : 'text-red-700'
                                        }`}>
                                        {diff.difficulty}
                                    </span>
                                    <span className="text-sm text-slate-500">
                                        {diff.attempted} attempts
                                    </span>
                                </div>
                                <div className="text-2xl font-bold text-slate-900">
                                    {diff.accuracy}%
                                </div>
                                <div className="mt-2 h-2 bg-white rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${diff.difficulty === 'EASY'
                                                ? 'bg-emerald-500'
                                                : diff.difficulty === 'MEDIUM'
                                                    ? 'bg-amber-500'
                                                    : 'bg-red-500'
                                            }`}
                                        style={{ width: `${diff.accuracy}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
