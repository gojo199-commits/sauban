'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatsCard } from '@/components/StatsCard'
import {
    Briefcase,
    Users,
    UserCheck,
    Plus,
    Loader2,
    MapPin,
    DollarSign,
    Calendar
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Job {
    id: string
    title: string
    description: string
    requiredSkills: string[]
    minCGPA: number
    salary: string | null
    location: string | null
    createdAt: string
    applicationCount: number
}

export default function CompanyDashboard() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [jobs, setJobs] = useState<Job[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    useEffect(() => {
        async function fetchJobs() {
            try {
                const res = await fetch('/api/company/jobs')
                if (res.ok) {
                    const data = await res.json()
                    setJobs(data)
                }
            } catch (error) {
                console.error('Failed to fetch jobs:', error)
            } finally {
                setIsLoading(false)
            }
        }

        if (status === 'authenticated') {
            fetchJobs()
        }
    }, [status])

    if (status === 'loading' || isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
            </div>
        )
    }

    const totalApplications = jobs.reduce((sum, job) => sum + job.applicationCount, 0)

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Welcome, {session?.user?.name || 'Company'}!
                    </h1>
                    <p className="text-slate-600 mt-1">
                        Manage your job postings and find the best candidates
                    </p>
                </div>
                <Link href="/post-job">
                    <Button>
                        <Plus className="mr-2 h-5 w-5" />
                        Post New Job
                    </Button>
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <StatsCard
                    title="Total Jobs Posted"
                    value={jobs.length}
                    icon={Briefcase}
                />
                <StatsCard
                    title="Total Applications"
                    value={totalApplications}
                    icon={Users}
                />
                <StatsCard
                    title="Active Positions"
                    value={jobs.length}
                    icon={UserCheck}
                />
            </div>

            {/* Jobs Grid */}
            <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Your Job Postings</h2>
            </div>

            {jobs.length === 0 ? (
                <Card>
                    <CardContent className="p-12 text-center">
                        <Briefcase className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">
                            No job postings yet
                        </h3>
                        <p className="text-slate-600 mb-6">
                            Create your first job posting to start receiving applications
                        </p>
                        <Link href="/post-job">
                            <Button>
                                <Plus className="mr-2 h-5 w-5" />
                                Post Your First Job
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job) => (
                        <Card key={job.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CardTitle className="text-lg">{job.title}</CardTitle>
                                <p className="text-sm text-slate-500 line-clamp-2">
                                    {job.description}
                                </p>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {/* Skills */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {job.requiredSkills.slice(0, 3).map((skill) => (
                                            <Badge key={skill} variant="default">
                                                {skill}
                                            </Badge>
                                        ))}
                                        {job.requiredSkills.length > 3 && (
                                            <Badge variant="default">
                                                +{job.requiredSkills.length - 3} more
                                            </Badge>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                                        <div className="flex items-center gap-1">
                                            <span className="font-medium">Min CGPA:</span>
                                            <span>{job.minCGPA}</span>
                                        </div>
                                        {job.salary && (
                                            <div className="flex items-center gap-1">
                                                <DollarSign className="h-4 w-4" />
                                                <span>{job.salary}</span>
                                            </div>
                                        )}
                                        {job.location && (
                                            <div className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                <span>{job.location}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                        <div className="flex items-center gap-2 text-sm">
                                            <Users className="h-4 w-4 text-slate-400" />
                                            <span className="text-slate-600">
                                                {job.applicationCount} applications
                                            </span>
                                        </div>
                                        <Link href={`/candidates/${job.id}`}>
                                            <Button variant="secondary" size="sm">
                                                View Candidates
                                            </Button>
                                        </Link>
                                    </div>

                                    <div className="flex items-center gap-1 text-xs text-slate-400">
                                        <Calendar className="h-3 w-3" />
                                        <span>Posted {formatDate(new Date(job.createdAt))}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
