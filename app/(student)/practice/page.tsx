'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { QuestionCard } from '@/components/QuestionCard'
import {
    Filter,
    Loader2,
    ChevronRight,
    BookOpen,
    RefreshCw
} from 'lucide-react'

interface Topic {
    id: string
    name: string
    category: string
    questionCount: number
}

interface Question {
    id: string
    content: string
    options: string[]
    correctAnswer: string
    explanation: string | null
    difficulty: string
    topic: { name: string }
}

export default function PracticePage() {
    const { status } = useSession()
    const router = useRouter()
    const [topics, setTopics] = useState<Topic[]>([])
    const [questions, setQuestions] = useState<Question[]>([])
    const [selectedTopic, setSelectedTopic] = useState<string>('')
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set())

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    useEffect(() => {
        async function fetchTopics() {
            try {
                const res = await fetch('/api/topics')
                if (res.ok) {
                    const data = await res.json()
                    setTopics(data)
                }
            } catch (error) {
                console.error('Failed to fetch topics:', error)
            }
        }

        if (status === 'authenticated') {
            fetchTopics()
        }
    }, [status])

    const fetchQuestions = useCallback(async () => {
        setIsLoading(true)
        try {
            const params = new URLSearchParams()
            if (selectedTopic) params.set('topicId', selectedTopic)
            if (selectedDifficulty) params.set('difficulty', selectedDifficulty)
            params.set('limit', '20')

            const res = await fetch(`/api/questions?${params}`)
            if (res.ok) {
                const data = await res.json()
                setQuestions(data)
                setCurrentIndex(0)
                setAnsweredQuestions(new Set())
            }
        } catch (error) {
            console.error('Failed to fetch questions:', error)
        } finally {
            setIsLoading(false)
        }
    }, [selectedTopic, selectedDifficulty])

    useEffect(() => {
        if (status === 'authenticated') {
            fetchQuestions()
        }
    }, [status, fetchQuestions])

    const handleSubmitAnswer = async (questionId: string, answer: string, timeTaken: number) => {
        try {
            await fetch('/api/questions/attempt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ questionId, answer, timeTaken }),
            })
            setAnsweredQuestions(prev => new Set(prev).add(questionId))
        } catch (error) {
            console.error('Failed to submit answer:', error)
        }
    }

    const handleNextQuestion = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1)
        }
    }

    const currentQuestion = questions[currentIndex]
    const progress = questions.length > 0 ? ((answeredQuestions.size / questions.length) * 100) : 0

    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Practice Questions</h1>
                <p className="text-slate-600 mt-1">
                    Filter by topic and difficulty to focus your practice
                </p>
            </div>

            {/* Filters */}
            <Card className="mb-8">
                <CardContent className="p-6">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2">
                            <Filter className="h-5 w-5 text-slate-500" />
                            <span className="text-sm font-medium text-slate-700">Filters:</span>
                        </div>

                        <select
                            value={selectedTopic}
                            onChange={(e) => setSelectedTopic(e.target.value)}
                            className="h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                        >
                            <option value="">All Topics</option>
                            {topics.map((topic) => (
                                <option key={topic.id} value={topic.id}>
                                    {topic.name} ({topic.questionCount})
                                </option>
                            ))}
                        </select>

                        <div className="flex gap-2">
                            {['', 'EASY', 'MEDIUM', 'HARD'].map((diff) => (
                                <button
                                    key={diff}
                                    onClick={() => setSelectedDifficulty(diff)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedDifficulty === diff
                                            ? 'bg-slate-800 text-white'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    {diff || 'All'}
                                </button>
                            ))}
                        </div>

                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={fetchQuestions}
                            className="ml-auto"
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Refresh
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Progress Bar */}
            {questions.length > 0 && (
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">
                            Question {currentIndex + 1} of {questions.length}
                        </span>
                        <span className="text-sm text-slate-500">
                            {answeredQuestions.size} answered
                        </span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-slate-800 transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Question Area */}
            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
                </div>
            ) : questions.length === 0 ? (
                <Card>
                    <CardContent className="p-12 text-center">
                        <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">
                            No questions available
                        </h3>
                        <p className="text-slate-600">
                            Try adjusting your filters or check back later for new questions.
                        </p>
                    </CardContent>
                </Card>
            ) : currentQuestion ? (
                <div className="max-w-3xl mx-auto">
                    <QuestionCard
                        key={currentQuestion.id}
                        question={currentQuestion}
                        onSubmit={handleSubmitAnswer}
                    />

                    {answeredQuestions.has(currentQuestion.id) && currentIndex < questions.length - 1 && (
                        <div className="mt-6 flex justify-end">
                            <Button onClick={handleNextQuestion}>
                                Next Question
                                <ChevronRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    )}

                    {answeredQuestions.has(currentQuestion.id) && currentIndex === questions.length - 1 && (
                        <Card className="mt-6 bg-emerald-50 border-emerald-200">
                            <CardContent className="p-6 text-center">
                                <h3 className="text-lg font-semibold text-emerald-900 mb-2">
                                    🎉 Session Complete!
                                </h3>
                                <p className="text-emerald-700 mb-4">
                                    You&apos;ve completed all questions in this set.
                                </p>
                                <Button onClick={fetchQuestions} variant="secondary">
                                    <RefreshCw className="mr-2 h-4 w-4" />
                                    Load More Questions
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            ) : null}

            {/* Question Navigation */}
            {questions.length > 0 && (
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle className="text-base font-medium">Question Navigator</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {questions.map((q, index) => (
                                <button
                                    key={q.id}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${index === currentIndex
                                            ? 'bg-slate-800 text-white'
                                            : answeredQuestions.has(q.id)
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 mt-4 text-sm text-slate-600">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-slate-800" />
                                <span>Current</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-emerald-100" />
                                <span>Answered</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-slate-100" />
                                <span>Unanswered</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
