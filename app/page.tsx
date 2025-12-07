import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  GraduationCap,
  Target,
  BarChart3,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Users,
  TrendingUp
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-8">
              <span className="animate-pulse w-2 h-2 bg-emerald-400 rounded-full" />
              500+ students placed successfully
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Ace Your
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"> Campus Placements</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Practice aptitude, technical, and coding questions. Get personalized recommendations
              and match with top companies based on your skills and performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-8">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/10">
            {[
              { value: '500+', label: 'Questions' },
              { value: '50+', label: 'Topics' },
              { value: '95%', label: 'Success Rate' },
              { value: '100+', label: 'Companies' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-slate-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A comprehensive platform designed to help you prepare for campus placements effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Practice Questions',
                description: 'Hundreds of curated aptitude, technical, and coding questions with detailed explanations.',
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: BarChart3,
                title: 'Performance Analytics',
                description: 'Track your progress with detailed analytics. Identify weak areas and improve systematically.',
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: TrendingUp,
                title: 'Smart Recommendations',
                description: 'AI-powered question recommendations based on your performance and weak topics.',
                color: 'bg-purple-50 text-purple-600',
              },
              {
                icon: Briefcase,
                title: 'Job Matching',
                description: 'Get matched with companies based on your skills, CGPA, and practice performance.',
                color: 'bg-amber-50 text-amber-600',
              },
              {
                icon: Users,
                title: 'Company Portal',
                description: 'Companies can post jobs and find the best candidates with our smart matching algorithm.',
                color: 'bg-pink-50 text-pink-600',
              },
              {
                icon: CheckCircle,
                title: 'Topic Coverage',
                description: 'Comprehensive coverage of logical reasoning, quantitative aptitude, DSA, and more.',
                color: 'bg-cyan-50 text-cyan-600',
              },
            ].map((feature, i) => (
              <Card key={i} className="border-0 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-12 text-white">
            <GraduationCap className="h-16 w-16 mx-auto mb-6 text-emerald-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
              Join thousands of students who have successfully prepared for their placements using our platform.
            </p>
            <Link href="/register">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-10">
                Create Free Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="p-2 bg-slate-800 rounded-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">PlacePrep</span>
            </div>
            <p className="text-slate-600">
              © 2024 PlacePrep. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
