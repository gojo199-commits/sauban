'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { GraduationCap, Loader2, X } from 'lucide-react'

export default function RegisterPage() {
    const router = useRouter()
    const [role, setRole] = useState<'STUDENT' | 'COMPANY'>('STUDENT')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    // Common fields
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')

    // Student fields
    const [cgpa, setCgpa] = useState('')
    const [branch, setBranch] = useState('')
    const [graduationYear, setGraduationYear] = useState('')
    const [skills, setSkills] = useState<string[]>([])
    const [skillInput, setSkillInput] = useState('')

    // Company fields
    const [description, setDescription] = useState('')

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
        setIsLoading(true)

        try {
            const body = role === 'STUDENT'
                ? {
                    email,
                    password,
                    name,
                    role: 'STUDENT',
                    cgpa: cgpa ? parseFloat(cgpa) : undefined,
                    branch: branch || undefined,
                    graduationYear: graduationYear ? parseInt(graduationYear) : undefined,
                    skills,
                }
                : {
                    email,
                    password,
                    name,
                    role: 'COMPANY',
                    description: description || undefined,
                }

            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })

            const data = await res.json()

            if (!res.ok) {
                setError(data.error || 'Registration failed')
                return
            }

            router.push('/login?registered=true')
        } catch {
            setError('Something went wrong. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-100 to-slate-50">
            <Card className="w-full max-w-md animate-slide-up">
                <CardHeader className="text-center">
                    <div className="mx-auto p-3 bg-slate-800 rounded-xl w-fit mb-4">
                        <GraduationCap className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Create an account</CardTitle>
                    <CardDescription>Get started with PlacePrep today</CardDescription>
                </CardHeader>
                <CardContent>
                    {/* Role Tabs */}
                    <div className="flex rounded-lg bg-slate-100 p-1 mb-6">
                        <button
                            type="button"
                            onClick={() => setRole('STUDENT')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'STUDENT'
                                    ? 'bg-white text-slate-900 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            Student
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('COMPANY')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'COMPANY'
                                    ? 'bg-white text-slate-900 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            Company
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label={role === 'STUDENT' ? 'Full Name' : 'Company Name'}
                            type="text"
                            placeholder={role === 'STUDENT' ? 'John Doe' : 'TechCorp Inc.'}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            label="Email"
                            type="email"
                            placeholder="email@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Min. 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />

                        {role === 'STUDENT' ? (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input
                                        label="CGPA"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        max="10"
                                        placeholder="8.5"
                                        value={cgpa}
                                        onChange={(e) => setCgpa(e.target.value)}
                                    />
                                    <Input
                                        label="Graduation Year"
                                        type="number"
                                        placeholder="2025"
                                        value={graduationYear}
                                        onChange={(e) => setGraduationYear(e.target.value)}
                                    />
                                </div>
                                <Input
                                    label="Branch"
                                    type="text"
                                    placeholder="Computer Science"
                                    value={branch}
                                    onChange={(e) => setBranch(e.target.value)}
                                />
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                        Skills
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
                            </>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Company Description
                                </label>
                                <textarea
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 resize-none"
                                    rows={3}
                                    placeholder="Tell us about your company..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                        )}

                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                'Create account'
                            )}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-sm text-slate-600">
                        Already have an account?{' '}
                        <Link href="/login" className="font-medium text-slate-900 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
