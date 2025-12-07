import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting seed...')

    // Clean existing data
    await prisma.questionAttempt.deleteMany()
    await prisma.application.deleteMany()
    await prisma.question.deleteMany()
    await prisma.topic.deleteMany()
    await prisma.jobPosting.deleteMany()
    await prisma.company.deleteMany()
    await prisma.user.deleteMany()

    console.log('✅ Cleaned existing data')

    // Create Topics
    const topics = await Promise.all([
        // APTITUDE
        prisma.topic.create({
            data: {
                name: 'Logical Reasoning',
                category: 'APTITUDE',
                description: 'Questions testing logical thinking and reasoning abilities',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Quantitative Aptitude',
                category: 'APTITUDE',
                description: 'Mathematical and numerical problem solving',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Verbal Ability',
                category: 'APTITUDE',
                description: 'English language and comprehension skills',
            },
        }),
        // TECHNICAL
        prisma.topic.create({
            data: {
                name: 'Data Structures & Algorithms',
                category: 'TECHNICAL',
                description: 'Core computer science concepts and problem solving',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Database Management',
                category: 'TECHNICAL',
                description: 'SQL, database design, and management concepts',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Operating Systems',
                category: 'TECHNICAL',
                description: 'OS concepts, process management, and memory management',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Computer Networks',
                category: 'TECHNICAL',
                description: 'Networking protocols and concepts',
            },
        }),
        prisma.topic.create({
            data: {
                name: 'Web Development',
                category: 'TECHNICAL',
                description: 'Frontend, backend, and full-stack development concepts',
            },
        }),
    ])

    console.log(`✅ Created ${topics.length} topics`)

    // Create Questions
    const questionsData = [
        // Logical Reasoning
        {
            topicId: topics[0].id,
            content: 'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops definitely Lazzies?',
            options: ['Yes', 'No', 'Cannot be determined', 'Only some Bloops are Lazzies'],
            correctAnswer: 'Yes',
            explanation: 'This is a classic syllogism. If A⊂B and B⊂C, then A⊂C. All Bloops are Lazzies.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[0].id,
            content: 'In a certain code, COMPUTER is written as RFUVQNPC. How will PRINTER be written?',
            options: ['QSJOUFS', 'SJOQSFS', 'SFUOJSQ', 'QSJOFSQ'],
            correctAnswer: 'QSJOUFS',
            explanation: 'Each letter is shifted by +1 position and the word is reversed.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[0].id,
            content: 'If 5 + 3 = 28, 9 + 1 = 810, then 7 + 4 = ?',
            options: ['311', '411', '112', '211'],
            correctAnswer: '311',
            explanation: 'Pattern: difference followed by sum. 7-4=3, 7+4=11, so answer is 311.',
            difficulty: 'HARD',
        },
        {
            topicId: topics[0].id,
            content: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
            options: ['40', '42', '44', '46'],
            correctAnswer: '42',
            explanation: 'Differences are 4, 6, 8, 10, 12. So next is 30 + 12 = 42.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[0].id,
            content: 'A clock shows 3:15. What is the angle between the hour and minute hands?',
            options: ['0°', '7.5°', '15°', '22.5°'],
            correctAnswer: '7.5°',
            explanation: 'At 3:15, minute hand is at 3. Hour hand has moved 7.5° from 3 (15 min = 7.5°).',
            difficulty: 'MEDIUM',
        },
        // Quantitative Aptitude
        {
            topicId: topics[1].id,
            content: 'A train 150m long crosses a pole in 15 seconds. What is its speed in km/h?',
            options: ['36 km/h', '40 km/h', '42 km/h', '45 km/h'],
            correctAnswer: '36 km/h',
            explanation: 'Speed = 150/15 = 10 m/s = 10 × 3.6 = 36 km/h',
            difficulty: 'EASY',
        },
        {
            topicId: topics[1].id,
            content: 'If A can complete a work in 12 days and B can complete it in 18 days, how long will they take together?',
            options: ['6.2 days', '7.2 days', '8.2 days', '9.2 days'],
            correctAnswer: '7.2 days',
            explanation: 'Combined work rate = 1/12 + 1/18 = 5/36. Time = 36/5 = 7.2 days.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[1].id,
            content: 'A shopkeeper marks up goods by 40% and then offers a 20% discount. What is the profit percentage?',
            options: ['8%', '10%', '12%', '15%'],
            correctAnswer: '12%',
            explanation: 'If CP = 100, MP = 140, SP = 140 × 0.8 = 112. Profit = 12%.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[1].id,
            content: 'The compound interest on a sum for 2 years at 10% p.a. is ₹420. What is the principal?',
            options: ['₹1800', '₹2000', '₹2200', '₹2500'],
            correctAnswer: '₹2000',
            explanation: 'CI = P[(1+r)^n - 1]. 420 = P[(1.1)^2 - 1] = P × 0.21. P = 2000.',
            difficulty: 'HARD',
        },
        {
            topicId: topics[1].id,
            content: 'In a mixture of 45 liters, the ratio of milk to water is 4:1. How much water must be added to make the ratio 3:2?',
            options: ['12 liters', '15 liters', '18 liters', '20 liters'],
            correctAnswer: '15 liters',
            explanation: 'Milk = 36L, Water = 9L. For 3:2 ratio, 36/x = 3/2, x = 24. Add 24-9 = 15L water.',
            difficulty: 'HARD',
        },
        // Verbal Ability
        {
            topicId: topics[2].id,
            content: 'Choose the word most similar in meaning to "Ephemeral":',
            options: ['Eternal', 'Transient', 'Permanent', 'Steady'],
            correctAnswer: 'Transient',
            explanation: 'Ephemeral means lasting for a very short time, same as transient.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[2].id,
            content: 'Select the correct sentence:',
            options: [
                'Neither of the students have completed their homework.',
                'Neither of the students has completed his homework.',
                'Neither of the students has completed their homework.',
                'Neither of the student has completed their homework.',
            ],
            correctAnswer: 'Neither of the students has completed his homework.',
            explanation: '"Neither" takes a singular verb and singular pronoun.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[2].id,
            content: 'Choose the correct idiom: "To bury the hatchet" means:',
            options: ['To hide something', 'To make peace', 'To dig deep', 'To give up'],
            correctAnswer: 'To make peace',
            explanation: '"Bury the hatchet" means to end a conflict and make peace.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[2].id,
            content: 'Find the error: "The committee have decided to postpone the meeting."',
            options: ['The committee', 'have decided', 'to postpone', 'the meeting'],
            correctAnswer: 'have decided',
            explanation: '"Committee" is a collective noun and takes singular verb "has decided".',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[2].id,
            content: 'Choose the antonym of "Gregarious":',
            options: ['Sociable', 'Reclusive', 'Friendly', 'Outgoing'],
            correctAnswer: 'Reclusive',
            explanation: 'Gregarious means sociable; reclusive means avoiding company.',
            difficulty: 'HARD',
        },
        // Data Structures & Algorithms
        {
            topicId: topics[3].id,
            content: 'What is the time complexity of inserting an element in a balanced BST?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctAnswer: 'O(log n)',
            explanation: 'In a balanced BST, insertion requires traversing the height, which is O(log n).',
            difficulty: 'EASY',
        },
        {
            topicId: topics[3].id,
            content: 'Which data structure is used for implementing LRU cache?',
            options: ['Array', 'Stack', 'HashMap + Doubly Linked List', 'Queue'],
            correctAnswer: 'HashMap + Doubly Linked List',
            explanation: 'LRU cache needs O(1) access (HashMap) and O(1) removal (Doubly Linked List).',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[3].id,
            content: 'The worst-case time complexity of QuickSort is:',
            options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
            correctAnswer: 'O(n²)',
            explanation: 'Worst case occurs when pivot is always smallest/largest, resulting in O(n²).',
            difficulty: 'EASY',
        },
        {
            topicId: topics[3].id,
            content: 'What is the space complexity of merge sort?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctAnswer: 'O(n)',
            explanation: 'Merge sort needs O(n) auxiliary space for merging.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[3].id,
            content: 'Which algorithm is best for finding shortest path in a weighted graph with negative edges?',
            options: ['Dijkstra', 'Bellman-Ford', 'BFS', "Floyd-Warshall"],
            correctAnswer: 'Bellman-Ford',
            explanation: 'Bellman-Ford can handle negative edge weights, unlike Dijkstra.',
            difficulty: 'HARD',
        },
        // Database Management
        {
            topicId: topics[4].id,
            content: 'Which normal form eliminates transitive dependency?',
            options: ['1NF', '2NF', '3NF', 'BCNF'],
            correctAnswer: '3NF',
            explanation: '3NF eliminates transitive dependencies on non-prime attributes.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[4].id,
            content: 'What is the purpose of an index in a database?',
            options: ['To store data', 'To speed up queries', 'To enforce constraints', 'To backup data'],
            correctAnswer: 'To speed up queries',
            explanation: 'Indexes create a data structure that allows faster data retrieval.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[4].id,
            content: 'Which SQL clause is used to filter groups?',
            options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'],
            correctAnswer: 'HAVING',
            explanation: 'HAVING filters groups after GROUP BY; WHERE filters rows before grouping.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[4].id,
            content: 'What does ACID stand for in database transactions?',
            options: [
                'Atomicity, Consistency, Isolation, Durability',
                'Addition, Calculation, Insertion, Deletion',
                'Atomicity, Calculation, Isolation, Durability',
                'Addition, Consistency, Insertion, Durability',
            ],
            correctAnswer: 'Atomicity, Consistency, Isolation, Durability',
            explanation: 'ACID properties ensure reliable database transactions.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[4].id,
            content: 'In a B+ tree, where are the actual data records stored?',
            options: ['Root nodes', 'Internal nodes', 'Leaf nodes', 'All nodes'],
            correctAnswer: 'Leaf nodes',
            explanation: 'In B+ trees, all data records are stored at leaf nodes, internal nodes contain keys.',
            difficulty: 'HARD',
        },
        // Operating Systems
        {
            topicId: topics[5].id,
            content: 'Which scheduling algorithm may cause starvation?',
            options: ['Round Robin', 'FCFS', 'Priority Scheduling', 'SJF'],
            correctAnswer: 'Priority Scheduling',
            explanation: 'Low priority processes may never execute if high priority processes keep arriving.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[5].id,
            content: 'What is a deadlock?',
            options: [
                'A process waiting for CPU',
                'Multiple processes waiting for each other indefinitely',
                'System crash',
                'Memory overflow',
            ],
            correctAnswer: 'Multiple processes waiting for each other indefinitely',
            explanation: 'Deadlock occurs when processes are waiting for resources held by each other.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[5].id,
            content: 'Which page replacement algorithm has the lowest page fault rate?',
            options: ['FIFO', 'LRU', 'Optimal', 'Random'],
            correctAnswer: 'Optimal',
            explanation: 'Optimal algorithm replaces the page that will not be used for the longest time.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[5].id,
            content: 'What is the purpose of virtual memory?',
            options: [
                'To increase CPU speed',
                'To allow programs larger than physical memory',
                'To backup data',
                'To encrypt data',
            ],
            correctAnswer: 'To allow programs larger than physical memory',
            explanation: 'Virtual memory allows running programs larger than available RAM using disk space.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[5].id,
            content: 'Which of the following is NOT a condition for deadlock?',
            options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
            correctAnswer: 'Preemption',
            explanation: 'No Preemption (not Preemption) is one of the four conditions for deadlock.',
            difficulty: 'HARD',
        },
        // Computer Networks
        {
            topicId: topics[6].id,
            content: 'Which layer of OSI model is responsible for routing?',
            options: ['Physical', 'Data Link', 'Network', 'Transport'],
            correctAnswer: 'Network',
            explanation: 'Network layer (Layer 3) handles routing and logical addressing.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[6].id,
            content: 'What is the default port number for HTTPS?',
            options: ['80', '443', '8080', '22'],
            correctAnswer: '443',
            explanation: 'HTTPS uses port 443 by default; HTTP uses port 80.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[6].id,
            content: 'Which protocol is connection-oriented?',
            options: ['UDP', 'TCP', 'IP', 'ICMP'],
            correctAnswer: 'TCP',
            explanation: 'TCP establishes a connection before data transfer, ensuring reliable delivery.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[6].id,
            content: 'What is the purpose of ARP?',
            options: [
                'Convert IP to MAC address',
                'Convert MAC to IP address',
                'Route packets',
                'Encrypt data',
            ],
            correctAnswer: 'Convert IP to MAC address',
            explanation: 'ARP (Address Resolution Protocol) maps IP addresses to MAC addresses.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[6].id,
            content: 'Which protocol is used for secure file transfer?',
            options: ['FTP', 'SFTP', 'HTTP', 'SMTP'],
            correctAnswer: 'SFTP',
            explanation: 'SFTP (SSH File Transfer Protocol) provides secure file transfer over SSH.',
            difficulty: 'MEDIUM',
        },
        // Web Development
        {
            topicId: topics[7].id,
            content: 'What does the "use strict" directive do in JavaScript?',
            options: [
                'Makes code run faster',
                'Enables strict mode with stricter parsing and error handling',
                'Compiles JavaScript',
                'Enables ES6 features',
            ],
            correctAnswer: 'Enables strict mode with stricter parsing and error handling',
            explanation: 'Strict mode catches common coding mistakes and "unsafe" actions.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[7].id,
            content: 'Which HTTP method is idempotent?',
            options: ['POST', 'PUT', 'PATCH', 'None'],
            correctAnswer: 'PUT',
            explanation: 'PUT is idempotent - making the same request multiple times has the same effect.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[7].id,
            content: 'What is the purpose of useMemo in React?',
            options: [
                'To store component state',
                'To memoize expensive calculations',
                'To handle side effects',
                'To create refs',
            ],
            correctAnswer: 'To memoize expensive calculations',
            explanation: 'useMemo caches computation results to avoid recalculation on every render.',
            difficulty: 'MEDIUM',
        },
        {
            topicId: topics[7].id,
            content: 'Which CSS property creates a flex container?',
            options: ['display: block', 'display: flex', 'display: grid', 'display: inline'],
            correctAnswer: 'display: flex',
            explanation: 'display: flex creates a flex container for flexible box layout.',
            difficulty: 'EASY',
        },
        {
            topicId: topics[7].id,
            content: 'What is the difference between localStorage and sessionStorage?',
            options: [
                'localStorage is faster',
                'sessionStorage persists after browser close, localStorage does not',
                'localStorage persists after browser close, sessionStorage does not',
                'No difference',
            ],
            correctAnswer: 'localStorage persists after browser close, sessionStorage does not',
            explanation: 'localStorage has no expiration; sessionStorage clears when the session ends.',
            difficulty: 'MEDIUM',
        },
    ]

    const questions = await Promise.all(
        questionsData.map((q) =>
            prisma.question.create({
                data: {
                    content: q.content,
                    options: q.options,
                    correctAnswer: q.correctAnswer,
                    explanation: q.explanation,
                    difficulty: q.difficulty as 'EASY' | 'MEDIUM' | 'HARD',
                    topicId: q.topicId,
                },
            })
        )
    )

    console.log(`✅ Created ${questions.length} questions`)

    // Create Students
    const hashedPassword = await bcrypt.hash('student123', 10)
    const students = await Promise.all([
        prisma.user.create({
            data: {
                email: 'rahul@example.com',
                password: hashedPassword,
                name: 'Rahul Sharma',
                role: 'STUDENT',
                rollNumber: 'CS2021001',
                cgpa: 9.2,
                branch: 'Computer Science',
                graduationYear: 2025,
                skills: ['React', 'Node.js', 'Python', 'JavaScript', 'MongoDB'],
            },
        }),
        prisma.user.create({
            data: {
                email: 'priya@example.com',
                password: hashedPassword,
                name: 'Priya Patel',
                role: 'STUDENT',
                rollNumber: 'IT2021002',
                cgpa: 8.5,
                branch: 'Information Technology',
                graduationYear: 2025,
                skills: ['Java', 'Spring Boot', 'MySQL', 'AWS'],
            },
        }),
        prisma.user.create({
            data: {
                email: 'amit@example.com',
                password: hashedPassword,
                name: 'Amit Kumar',
                role: 'STUDENT',
                rollNumber: 'CS2021003',
                cgpa: 7.8,
                branch: 'Computer Science',
                graduationYear: 2025,
                skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
            },
        }),
        prisma.user.create({
            data: {
                email: 'sneha@example.com',
                password: hashedPassword,
                name: 'Sneha Gupta',
                role: 'STUDENT',
                rollNumber: 'ECE2021004',
                cgpa: 9.0,
                branch: 'Electronics',
                graduationYear: 2025,
                skills: ['JavaScript', 'React', 'MongoDB', 'TypeScript'],
            },
        }),
        prisma.user.create({
            data: {
                email: 'vikram@example.com',
                password: hashedPassword,
                name: 'Vikram Singh',
                role: 'STUDENT',
                rollNumber: 'CS2021005',
                cgpa: 8.2,
                branch: 'Computer Science',
                graduationYear: 2025,
                skills: ['C++', 'Data Structures', 'Algorithms', 'Python'],
            },
        }),
    ])

    console.log(`✅ Created ${students.length} students (password: student123)`)

    // Create Companies
    const companyPassword = await bcrypt.hash('company123', 10)
    const companies = await Promise.all([
        prisma.company.create({
            data: {
                email: 'hr@techcorp.com',
                password: companyPassword,
                name: 'TechCorp Solutions',
                description: 'Leading software development company specializing in enterprise solutions.',
            },
        }),
        prisma.company.create({
            data: {
                email: 'hr@innovatesoft.com',
                password: companyPassword,
                name: 'InnovateSoft',
                description: 'Innovative startup focused on AI and machine learning products.',
            },
        }),
        prisma.company.create({
            data: {
                email: 'hr@datasystems.com',
                password: companyPassword,
                name: 'DataSystems Inc',
                description: 'Data analytics and business intelligence solutions provider.',
            },
        }),
    ])

    console.log(`✅ Created ${companies.length} companies (password: company123)`)

    // Create Job Postings
    const jobPostings = await Promise.all([
        prisma.jobPosting.create({
            data: {
                companyId: companies[0].id,
                title: 'Frontend Developer',
                description: 'We are looking for a skilled frontend developer with experience in React and modern JavaScript.',
                requiredSkills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
                minCGPA: 7.5,
                salary: '₹12 LPA',
                location: 'Bangalore',
            },
        }),
        prisma.jobPosting.create({
            data: {
                companyId: companies[0].id,
                title: 'Backend Developer',
                description: 'Join our backend team to build scalable APIs and microservices.',
                requiredSkills: ['Node.js', 'MongoDB', 'Express', 'Python'],
                minCGPA: 8.0,
                salary: '₹15 LPA',
                location: 'Hyderabad',
            },
        }),
        prisma.jobPosting.create({
            data: {
                companyId: companies[1].id,
                title: 'Full Stack Developer',
                description: 'Work on exciting AI-powered products as a full stack developer.',
                requiredSkills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
                minCGPA: 8.5,
                salary: '₹18 LPA',
                location: 'Mumbai',
            },
        }),
        prisma.jobPosting.create({
            data: {
                companyId: companies[2].id,
                title: 'Data Engineer',
                description: 'Build data pipelines and analytics infrastructure for our clients.',
                requiredSkills: ['Python', 'SQL', 'Data Structures', 'Spark'],
                minCGPA: 8.0,
                salary: '₹14 LPA',
                location: 'Pune',
            },
        }),
    ])

    console.log(`✅ Created ${jobPostings.length} job postings`)

    // Create Question Attempts
    const attempts = []
    for (const student of students) {
        // Each student attempts 10-15 random questions
        const numAttempts = Math.floor(Math.random() * 6) + 10
        const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5).slice(0, numAttempts)

        for (const question of shuffledQuestions) {
            const isCorrect = Math.random() > 0.4 // 60% accuracy on average
            const timeTaken = Math.floor(Math.random() * 150) + 30 // 30-180 seconds

            attempts.push(
                prisma.questionAttempt.create({
                    data: {
                        userId: student.id,
                        questionId: question.id,
                        isCorrect,
                        timeTaken,
                    },
                })
            )
        }
    }

    await Promise.all(attempts)
    console.log(`✅ Created ${attempts.length} question attempts`)

    // Create some applications
    const applications = await Promise.all([
        prisma.application.create({
            data: {
                studentId: students[0].id,
                jobPostingId: jobPostings[0].id,
                matchScore: 0.85,
                status: 'SHORTLISTED',
            },
        }),
        prisma.application.create({
            data: {
                studentId: students[1].id,
                jobPostingId: jobPostings[1].id,
                matchScore: 0.72,
                status: 'APPLIED',
            },
        }),
        prisma.application.create({
            data: {
                studentId: students[2].id,
                jobPostingId: jobPostings[2].id,
                matchScore: 0.58,
                status: 'APPLIED',
            },
        }),
        prisma.application.create({
            data: {
                studentId: students[3].id,
                jobPostingId: jobPostings[0].id,
                matchScore: 0.91,
                status: 'SELECTED',
            },
        }),
    ])

    console.log(`✅ Created ${applications.length} applications`)

    console.log('\n🎉 Seed completed successfully!')
    console.log('\n📧 Test Accounts:')
    console.log('   Students: rahul@example.com, priya@example.com, etc. (password: student123)')
    console.log('   Companies: hr@techcorp.com, hr@innovatesoft.com, etc. (password: company123)')
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
