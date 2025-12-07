import { User, JobPosting, QuestionAttempt, Question, Topic } from '@prisma/client'

type UserWithAttempts = User & {
    attempts: (QuestionAttempt & {
        question: Question & {
            topic: Topic
        }
    })[]
}

export async function calculateMatchScore(
    student: UserWithAttempts,
    job: JobPosting
): Promise<number> {
    let score = 0
    let weights = {
        cgpa: 0.25,
        skills: 0.35,
        performance: 0.40,
    }

    // CGPA Score (25%)
    if (student.cgpa) {
        if (student.cgpa >= job.minCGPA) {
            // Scale from 0.7 to 1.0 based on how much above minimum
            const cgpaAboveMin = student.cgpa - job.minCGPA
            const maxAbove = 10 - job.minCGPA
            const cgpaScore = 0.7 + (0.3 * (cgpaAboveMin / maxAbove))
            score += weights.cgpa * Math.min(cgpaScore, 1)
        } else {
            // Penalize if below minimum
            const cgpaRatio = student.cgpa / job.minCGPA
            score += weights.cgpa * cgpaRatio * 0.5
        }
    }

    // Skills Match Score (35%)
    if (student.skills && student.skills.length > 0 && job.requiredSkills.length > 0) {
        const studentSkillsLower = student.skills.map(s => s.toLowerCase())
        const requiredSkillsLower = job.requiredSkills.map(s => s.toLowerCase())

        let matchedSkills = 0
        for (const skill of requiredSkillsLower) {
            if (studentSkillsLower.some(s => s.includes(skill) || skill.includes(s))) {
                matchedSkills++
            }
        }

        const skillsScore = matchedSkills / job.requiredSkills.length
        score += weights.skills * skillsScore
    }

    // Performance Score (40%)
    if (student.attempts && student.attempts.length > 0) {
        const totalAttempts = student.attempts.length
        const correctAttempts = student.attempts.filter(a => a.isCorrect).length
        const accuracy = correctAttempts / totalAttempts

        // Also consider topic relevance based on job skills
        const jobSkillsLower = job.requiredSkills.map(s => s.toLowerCase())
        let relevantAttempts = 0
        let relevantCorrect = 0

        for (const attempt of student.attempts) {
            const topicLower = attempt.question.topic.name.toLowerCase()
            const isRelevant = jobSkillsLower.some(
                skill => topicLower.includes(skill) || skill.includes(topicLower)
            )

            if (isRelevant) {
                relevantAttempts++
                if (attempt.isCorrect) {
                    relevantCorrect++
                }
            }
        }

        // Base performance score on overall accuracy
        let performanceScore = accuracy * 0.6

        // Add bonus for relevant topic performance
        if (relevantAttempts > 0) {
            const relevantAccuracy = relevantCorrect / relevantAttempts
            performanceScore += relevantAccuracy * 0.4
        } else {
            performanceScore += accuracy * 0.4
        }

        // Bonus for having more attempts (up to 50 attempts)
        const attemptBonus = Math.min(totalAttempts / 50, 1) * 0.1
        performanceScore = Math.min(performanceScore + attemptBonus, 1)

        score += weights.performance * performanceScore
    }

    return Math.round(score * 100) / 100
}
