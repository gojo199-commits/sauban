'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    LayoutDashboard,
    BookOpen,
    BarChart3,
    Briefcase,
    Users,
    LogOut,
    GraduationCap
} from 'lucide-react'

export function Navbar() {
    const { data: session, status } = useSession()
    const pathname = usePathname()

    const isStudent = session?.user?.role === 'STUDENT'
    const isCompany = session?.user?.role === 'COMPANY'

    const studentLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/practice', label: 'Practice', icon: BookOpen },
        { href: '/performance', label: 'Performance', icon: BarChart3 },
    ]

    const companyLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/post-job', label: 'Post Job', icon: Briefcase },
    ]

    const links = isStudent ? studentLinks : isCompany ? companyLinks : []

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="p-2 bg-slate-800 rounded-lg">
                                <GraduationCap className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-slate-900">PlacePrep</span>
                        </Link>

                        {status === 'authenticated' && (
                            <div className="hidden md:flex ml-10 space-x-1">
                                {links.map((link) => {
                                    const Icon = link.icon
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className={cn(
                                                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
                                                pathname === link.href
                                                    ? 'bg-slate-100 text-slate-900'
                                                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                            )}
                                        >
                                            <Icon className="h-4 w-4" />
                                            {link.label}
                                        </Link>
                                    )
                                })}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {status === 'loading' ? (
                            <div className="h-4 w-20 bg-slate-200 animate-pulse rounded" />
                        ) : status === 'authenticated' ? (
                            <>
                                <span className="text-sm text-slate-600">
                                    Hello, <span className="font-medium text-slate-900">{session.user.name}</span>
                                </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                    className="text-slate-600"
                                >
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button size="sm">
                                        Get Started
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
