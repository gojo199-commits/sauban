'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Briefcase, Loader2, X, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PostJobPage() {
    const { status } = useSession()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [minCGPA, setMinCGPA] = useState('')
    const [salary, setSalary] = useState('')
    const [location, setLocation] = useState('')
    const [skills, setSkills] = useState<string[]>([])
    const [skillInput, setSkillInput] = useState('')

    const addSkill = () => {
        if (skillInput.trim() && !skills.includes(skillInput.trim())) {
            setSkills([...skills, skillInput.trim()])
            setSkillInput('')
        }
    }

    const removeSkill = (skill: string) => {
        setSkills(skills.filter((s) => s !== skill))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (skills.length === 0) {
            setError('Please add at least one required skill')
            return
        }

        setIsLoading(true)

        try {
            const res = await fetch('/api/company/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    description,
                    requiredSkills: skills,
                    minCGPA: parseFloat(minCGPA),
                    salary: salary || undefined,
                    location: location || undefined,
                }),
            })

            if (!res.ok) {
                const data = await res.json()
                setError(data.error || 'Failed to create job posting')
                return
            }

            router.push('/dashboard')
        } catch {
            setError('Something went wrong. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-slate-600" />
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <Link
                href="/dashboard"
                className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 mb-6"
            >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <Briefcase className="h-6 w-6 text-slate-600" />
                        </div>
                        <div>
                            <CardTitle>Post a New Job</CardTitle>
                            <CardDescription>
                                Fill in the details to create a new job posting
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Job Title"
                            placeholder="e.g., Frontend Developer"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                Job Description
                            </label>
                            <textarea
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 resize-none"
                                rows={4}
                                placeholder="Describe the role, responsibilities, and what you're looking for..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                Required Skills
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    className="flex-1 h-10 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                                    placeholder="Add a skill"
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault()
                                            addSkill()
                                        }
                                    }}
                                />
                                <Button type="button" variant="secondary" onClick={addSkill}>
                                    Add
                                </Button>
                            </div>
                            {skills.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                                        >
                                            {skill}
                                            <button
                                                type="button"
                                                onClick={() => removeSkill(skill)}
                                                className="hover:text-red-500"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Minimum CGPA"
                                type="number"
                                step="0.1"
                                min="0"
                                max="10"
                                placeholder="7.0"
                                value={minCGPA}
                                onChange={(e) => setMinCGPA(e.target.value)}
                                required
                            />
                            <Input
                                label="Salary (Optional)"
                                placeholder="e.g., ₹12 LPA"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            />
                        </div>

                        <Input
                            label="Location (Optional)"
                            placeholder="e.g., Bangalore, Remote"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />

                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                                {error}
                            </div>
                        )}

                        <div className="flex gap-4">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1"
                                onClick={() => router.push('/dashboard')}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" className="flex-1" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Posting...
                                    </>
                                ) : (
                                    'Post Job'
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
