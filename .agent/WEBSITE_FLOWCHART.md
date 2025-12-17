# PlacePrep (naaya) - Website Architecture Flowchart

## 🌐 High-Level System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             PLACEPREP PLATFORM                              │
│                    "naaya - Placement Preparation Platform"                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐  │
│  │   Landing   │───▶│    Auth     │───▶│   Student   │◀──▶│   Company   │  │
│  │    Page     │    │   System    │    │  Dashboard  │    │  Dashboard  │  │
│  └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘  │
│                           │                  │                   │          │
│                           ▼                  ▼                   ▼          │
│                    ┌─────────────────────────────────────────────────┐      │
│                    │              PostgreSQL Database                │      │
│                    │                  (via Prisma)                   │      │
│                    └─────────────────────────────────────────────────┘      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 User Flow Diagram

```
                                    ┌──────────────────┐
                                    │   VISITOR LANDS  │
                                    │   ON HOMEPAGE    │
                                    └────────┬─────────┘
                                             │
                                             ▼
                              ┌──────────────────────────────┐
                              │      LANDING PAGE (/)        │
                              │  ┌────────────────────────┐  │
                              │  │  • AnimatedHero        │  │
                              │  │  • WhatIsPlacePrep     │  │
                              │  │  • Topics              │  │
                              │  │  • Particle Effects    │  │
                              │  │  • Light Rays          │  │
                              │  │  • Geometric Shapes    │  │
                              │  └────────────────────────┘  │
                              └──────────────┬───────────────┘
                                             │
                           ┌─────────────────┼─────────────────┐
                           │                 │                 │
                           ▼                 ▼                 ▼
                    ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
                    │   Login     │   │  Register   │   │   Browse    │
                    │  /login     │   │  /register  │   │  Features   │
                    └──────┬──────┘   └──────┬──────┘   └─────────────┘
                           │                 │
                           └────────┬────────┘
                                    │
                                    ▼
                        ┌───────────────────────┐
                        │  NextAuth.js Session  │
                        │  JWT Authentication   │
                        └───────────┬───────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
                    ▼                               ▼
           ┌────────────────┐             ┌────────────────┐
           │  ROLE: STUDENT │             │ ROLE: COMPANY  │
           └───────┬────────┘             └───────┬────────┘
                   │                               │
                   ▼                               ▼
     ┌─────────────────────────┐     ┌─────────────────────────┐
     │   STUDENT DASHBOARD     │     │   COMPANY DASHBOARD     │
     └─────────────────────────┘     └─────────────────────────┘
```

---

## 🔀 Route Structure

```
app/
├── page.tsx ─────────────────────────▶ Landing Page (Home)
├── layout.tsx ───────────────────────▶ Root Layout (Navbar + Providers)
├── not-found.tsx ────────────────────▶ 404 Error Page
├── about/ ───────────────────────────▶ About Page
├── features/ ────────────────────────▶ Features Page
├── profile/ ─────────────────────────▶ User Profile Page
│
├── (auth)/ ──────────────────────────▶ Authentication Routes
│   ├── login/ ───────────────────────▶ /login
│   └── register/ ────────────────────▶ /register
│
├── (student)/ ───────────────────────▶ Student Protected Routes
│   ├── dashboard/ ───────────────────▶ /dashboard
│   ├── practice/ ────────────────────▶ /practice (Questions)
│   └── performance/ ─────────────────▶ /performance (Analytics)
│
├── (company)/ ───────────────────────▶ Company Protected Routes
│   ├── company-dashboard/ ───────────▶ /company-dashboard
│   ├── post-job/ ────────────────────▶ /post-job
│   └── candidates/ ──────────────────▶ /candidates
│
└── api/ ─────────────────────────────▶ Backend API Routes
    ├── auth/
    │   ├── [...nextauth]/ ───────────▶ NextAuth Handlers
    │   └── register/ ────────────────▶ User Registration
    │
    ├── questions/
    │   ├── route.ts ─────────────────▶ Get Questions
    │   ├── attempt/ ─────────────────▶ Submit Answer
    │   ├── random/ ──────────────────▶ Get Random Questions
    │   └── recommendations/ ─────────▶ AI Recommendations
    │
    ├── student/
    │   ├── dashboard/ ───────────────▶ Dashboard Data
    │   └── performance/ ─────────────▶ Performance Stats
    │
    ├── company/
    │   ├── jobs/ ────────────────────▶ Job Postings
    │   └── candidates/ ──────────────▶ View Candidates
    │
    ├── topics/ ──────────────────────▶ Available Topics
    └── matching/ ────────────────────▶ Job-Candidate Matching
```

---

## 🗄️ Database Schema Flowchart

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DATABASE MODELS                                 │
└─────────────────────────────────────────────────────────────────────────────┘

   ┌───────────────────┐           ┌───────────────────┐
   │       USER        │           │      COMPANY      │
   ├───────────────────┤           ├───────────────────┤
   │ id (PK)           │           │ id (PK)           │
   │ email (UNIQUE)    │           │ email (UNIQUE)    │
   │ password          │           │ password          │
   │ name              │           │ name              │
   │ role (ENUM)       │           │ description       │
   │ rollNumber        │           │ createdAt         │
   │ cgpa              │           └─────────┬─────────┘
   │ branch            │                     │
   │ graduationYear    │                     │ 1:N
   │ skills[]          │                     │
   └─────────┬─────────┘                     ▼
             │                     ┌───────────────────┐
             │ 1:N                 │    JOB POSTING    │
             │                     ├───────────────────┤
             ▼                     │ id (PK)           │
   ┌───────────────────┐           │ companyId (FK)    │
   │ QUESTION ATTEMPT  │           │ title             │
   ├───────────────────┤           │ description       │
   │ id (PK)           │           │ requiredSkills[]  │
   │ userId (FK)       │           │ minCGPA           │
   │ questionId (FK)   │           │ salary            │
   │ isCorrect         │           │ location          │
   │ timeTaken         │           │ createdAt         │
   │ attemptedAt       │           └─────────┬─────────┘
   └─────────┬─────────┘                     │
             │                               │ 1:N
             │ N:1                           │
             ▼                               ▼
   ┌───────────────────┐           ┌───────────────────┐
   │     QUESTION      │           │   APPLICATION     │
   ├───────────────────┤           ├───────────────────┤
   │ id (PK)           │           │ id (PK)           │
   │ content           │◀──────────│ studentId (FK)    │
   │ options[]         │           │ jobPostingId (FK) │
   │ correctAnswer     │           │ matchScore        │
   │ explanation       │           │ status (ENUM)     │
   │ difficulty (ENUM) │           │ appliedAt         │
   │ topicId (FK)      │           └───────────────────┘
   │ createdAt         │
   └─────────┬─────────┘
             │
             │ N:1
             ▼
   ┌───────────────────┐
   │       TOPIC       │
   ├───────────────────┤
   │ id (PK)           │
   │ name (UNIQUE)     │
   │ category (ENUM)   │
   │ description       │
   └───────────────────┘

ENUMS:
├── Role: STUDENT | COMPANY | ADMIN
├── Category: APTITUDE | TECHNICAL | CODING
├── Difficulty: EASY | MEDIUM | HARD
└── ApplicationStatus: APPLIED | SHORTLISTED | REJECTED | SELECTED
```

---

## 🔐 Authentication Flow

```
                              ┌─────────────────────┐
                              │    User Visits      │
                              │  /login or /register│
                              └──────────┬──────────┘
                                         │
                    ┌────────────────────┴────────────────────┐
                    │                                         │
                    ▼                                         ▼
           ┌────────────────┐                        ┌────────────────┐
           │   LOGIN PAGE   │                        │ REGISTER PAGE  │
           └───────┬────────┘                        └───────┬────────┘
                   │                                         │
                   │                                         ▼
                   │                              ┌──────────────────────┐
                   │                              │ POST /api/auth/      │
                   │                              │      register        │
                   │                              ├──────────────────────┤
                   │                              │ • Validate input     │
                   │                              │ • Hash password      │
                   │                              │ • Create User/Company│
                   │                              │ • Return success     │
                   │                              └──────────┬───────────┘
                   │                                         │
                   │◀────────────────────────────────────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │  NextAuth signIn()   │
        ├──────────────────────┤
        │ Credentials Provider │
        └──────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │  authorize() in      │
        │  lib/auth.ts         │
        ├──────────────────────┤
        │ 1. Check User table  │
        │ 2. Check Company     │
        │    table             │
        │ 3. Verify password   │
        │    (bcrypt)          │
        │ 4. Return user obj   │
        └──────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │    JWT Callbacks     │
        ├──────────────────────┤
        │ • jwt(): Add role,id │
        │ • session(): Expose  │
        │   user data          │
        └──────────┬───────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │  Session Created     │
        │  Role-Based Redirect │
        └──────────┬───────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
         ▼                   ▼
  ┌─────────────┐     ┌─────────────┐
  │  /dashboard │     │  /company-  │
  │  (STUDENT)  │     │  dashboard  │
  └─────────────┘     └─────────────┘
```

---

## 📱 Student User Journey

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         STUDENT USER JOURNEY                               │
└────────────────────────────────────────────────────────────────────────────┘

     ┌────────────┐
     │   Login    │
     └─────┬──────┘
           │
           ▼
     ┌────────────────────────────────────────────────────────┐
     │                  STUDENT DASHBOARD                      │
     │                    /dashboard                           │
     ├────────────────────────────────────────────────────────┤
     │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
     │  │ Total        │  │ Accuracy     │  │ Questions    │  │
     │  │ Attempts     │  │ Rate         │  │ Solved       │  │
     │  └──────────────┘  └──────────────┘  └──────────────┘  │
     └─────────────────────────┬──────────────────────────────┘
                               │
           ┌───────────────────┼───────────────────┐
           │                   │                   │
           ▼                   ▼                   ▼
     ┌───────────┐       ┌───────────┐       ┌───────────┐
     │ PRACTICE  │       │PERFORMANCE│       │  PROFILE  │
     │ /practice │       │/performance       │ /profile  │
     └─────┬─────┘       └─────┬─────┘       └───────────┘
           │                   │
           ▼                   ▼
     ┌───────────────┐   ┌───────────────┐
     │ Select Topic  │   │ View Charts:  │
     │ • Aptitude    │   │ • Topic-wise  │
     │ • Technical   │   │ • Difficulty  │
     │ • Coding      │   │ • Time-based  │
     └───────┬───────┘   └───────────────┘
             │
             ▼
     ┌───────────────────────┐
     │   GET /api/questions  │
     │   ?topic=X            │
     │   &difficulty=Y       │
     └───────────┬───────────┘
                 │
                 ▼
     ┌───────────────────────┐
     │   QUESTION CARD       │
     │   ┌─────────────────┐ │
     │   │ Question Text   │ │
     │   │ ○ Option A      │ │
     │   │ ○ Option B      │ │
     │   │ ○ Option C      │ │
     │   │ ○ Option D      │ │
     │   │ [Submit Answer] │ │
     │   └─────────────────┘ │
     └───────────┬───────────┘
                 │
                 ▼
     ┌───────────────────────┐
     │ POST /api/questions/  │
     │      attempt          │
     ├───────────────────────┤
     │ • Record attempt      │
     │ • Calculate if correct│
     │ • Store time taken    │
     │ • Update stats        │
     └───────────┬───────────┘
                 │
                 ▼
     ┌───────────────────────┐
     │   SHOW RESULT         │
     │   ✓ Correct / ✗ Wrong │
     │   Explanation shown   │
     └───────────────────────┘
```

---

## 🏢 Company User Journey

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         COMPANY USER JOURNEY                               │
└────────────────────────────────────────────────────────────────────────────┘

     ┌────────────┐
     │   Login    │
     └─────┬──────┘
           │
           ▼
     ┌────────────────────────────────────────────────────────┐
     │                 COMPANY DASHBOARD                       │
     │              /company-dashboard                         │
     ├────────────────────────────────────────────────────────┤
     │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
     │  │ Active Jobs  │  │ Total        │  │ Pending      │  │
     │  │ Posted       │  │ Applications │  │ Reviews      │  │
     │  └──────────────┘  └──────────────┘  └──────────────┘  │
     └─────────────────────────┬──────────────────────────────┘
                               │
           ┌───────────────────┼───────────────────┐
           │                   │                   │
           ▼                   ▼                   ▼
     ┌───────────┐       ┌───────────┐       ┌───────────┐
     │ POST JOB  │       │ VIEW      │       │ MANAGE    │
     │ /post-job │       │CANDIDATES │       │ JOBS      │
     └─────┬─────┘       │/candidates│       └───────────┘
           │             └─────┬─────┘
           ▼                   │
     ┌───────────────┐         ▼
     │ Create Job:   │   ┌───────────────────────┐
     │ • Title       │   │   GET /api/company/   │
     │ • Description │   │      candidates       │
     │ • Skills[]    │   └───────────┬───────────┘
     │ • Min CGPA    │               │
     │ • Salary      │               ▼
     │ • Location    │   ┌───────────────────────┐
     └───────┬───────┘   │ CANDIDATE LIST        │
             │           │ ┌─────────────────┐   │
             ▼           │ │ Student Name    │   │
     ┌───────────────┐   │ │ Match Score: 85%│   │
     │ POST /api/    │   │ │ Skills: [...]   │   │
     │ company/jobs  │   │ │ CGPA: 8.5       │   │
     └───────────────┘   │ │ [Shortlist]     │   │
                         │ └─────────────────┘   │
                         └───────────────────────┘
                                   │
                                   ▼
                         ┌───────────────────────┐
                         │   GET /api/matching   │
                         ├───────────────────────┤
                         │ AI Matching Algorithm │
                         │ • Compare skills      │
                         │ • Check CGPA          │
                         │ • Calculate score     │
                         └───────────────────────┘
```

---

## 🧩 Component Architecture

```
┌────────────────────────────────────────────────────────────────────────────┐
│                          COMPONENT HIERARCHY                               │
└────────────────────────────────────────────────────────────────────────────┘

RootLayout (app/layout.tsx)
├── Providers (NextAuth SessionProvider)
├── Navbar
│   ├── Logo
│   ├── Navigation Links
│   └── User Menu (Login/Profile)
│
└── {children} ─────────────────────────────────────┐
                                                    │
    ┌───────────────────────────────────────────────┘
    │
    ├── Landing Page (/)
    │   ├── BackgroundContainer
    │   │   └── [Background Image + Styling]
    │   ├── ParticleOverlay (Floating particles)
    │   ├── LightRays (Animated light effects)
    │   ├── GeometricShapes (Floating shapes)
    │   ├── CustomCursor (Interactive cursor)
    │   ├── MusicPlayer (Audio controls)
    │   ├── AnimatedHero
    │   │   └── Gradient Text Animation
    │   ├── ScrollScaleDown (Scroll effect wrapper)
    │   ├── ScrollReveal (Scroll animations)
    │   ├── WhatIsPlacePrep (Features section)
    │   └── Topics (Topic categories)
    │
    ├── Auth Pages (/login, /register)
    │   └── Form Components
    │
    ├── Student Pages
    │   ├── Dashboard
    │   │   ├── StatsCard (x3)
    │   │   └── PerformanceChart
    │   ├── Practice
    │   │   └── QuestionCard
    │   └── Performance
    │       └── PerformanceChart (Detailed)
    │
    └── Company Pages
        ├── Dashboard
        │   └── StatsCard (x3)
        ├── Post Job
        │   └── Job Form
        └── Candidates
            └── MatchScoreBar

SHARED UI COMPONENTS (components/ui/):
├── Button
├── Card
├── Badge
├── Progress
├── Input
└── Select

ANIMATION COMPONENTS (components/animations/):
├── AnimatedHero
├── CustomCursor
├── GeometricShapes
├── LightRays
├── MagneticButton
├── MusicPlayer
├── ParticleOverlay
├── ScrollReveal
└── ScrollScaleDown
```

---

## 🔄 API Request Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         API REQUEST LIFECYCLE                              │
└────────────────────────────────────────────────────────────────────────────┘

Client Component                    API Route                      Database
      │                                 │                              │
      │  1. HTTP Request                │                              │
      │  ─────────────────────────────▶ │                              │
      │     (with JWT session)          │                              │
      │                                 │                              │
      │                                 │  2. Authenticate             │
      │                                 │  ────────────────▶           │
      │                                 │    Check session             │
      │                                 │                              │
      │                                 │  3. Prisma Query             │
      │                                 │  ────────────────────────────▶
      │                                 │                              │
      │                                 │  4. Database Response        │
      │                                 │ ◀────────────────────────────│
      │                                 │                              │
      │  5. JSON Response               │                              │
      │ ◀───────────────────────────────│                              │
      │                                 │                              │
      │  6. Update UI State             │                              │
      ▼                                 │                              │

Example: Fetching Questions
─────────────────────────────────────────────────────────────────────────────
GET /api/questions?topicId=xxx&difficulty=MEDIUM

→ Route Handler validates params
→ Prisma: prisma.question.findMany({ where: { topicId, difficulty } })
→ Returns: [{ id, content, options, difficulty, topic }]
→ Client renders QuestionCard with data
```

---

## 📈 Performance Analytics Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                      PERFORMANCE TRACKING FLOW                             │
└────────────────────────────────────────────────────────────────────────────┘

    User Attempts Question
            │
            ▼
    ┌───────────────────┐
    │ Record Attempt    │
    │ POST /api/        │
    │ questions/attempt │
    └─────────┬─────────┘
              │
              ▼
    ┌───────────────────┐
    │ QuestionAttempt   │
    │ Created in DB:    │
    │ • userId          │
    │ • questionId      │
    │ • isCorrect       │
    │ • timeTaken       │
    │ • attemptedAt     │
    └─────────┬─────────┘
              │
              ▼
    ┌───────────────────────────────────────────────────┐
    │           PERFORMANCE CALCULATION                  │
    │ GET /api/student/performance                       │
    ├───────────────────────────────────────────────────┤
    │                                                   │
    │  ┌─────────────────┐    ┌─────────────────┐      │
    │  │ Topic-wise      │    │ Difficulty      │      │
    │  │ Accuracy        │    │ Breakdown       │      │
    │  │ ─────────────── │    │ ─────────────── │      │
    │  │ Aptitude: 75%   │    │ Easy: 90%       │      │
    │  │ Technical: 60%  │    │ Medium: 70%     │      │
    │  │ Coding: 45%     │    │ Hard: 40%       │      │
    │  └─────────────────┘    └─────────────────┘      │
    │                                                   │
    │  ┌─────────────────┐    ┌─────────────────┐      │
    │  │ Time Analysis   │    │ Progress Over   │      │
    │  │ ─────────────── │    │ Time            │      │
    │  │ Avg: 45 seconds │    │ ─────────────── │      │
    │  │ per question    │    │ Week 1: 60%     │      │
    │  │                 │    │ Week 2: 70%     │      │
    │  │                 │    │ Week 3: 75%     │      │
    │  └─────────────────┘    └─────────────────┘      │
    │                                                   │
    └───────────────────────────────────────────────────┘
              │
              ▼
    ┌───────────────────┐
    │ PerformanceChart  │
    │ Component renders │
    │ visual charts     │
    └───────────────────┘
```

---

## 🔗 Tech Stack Summary

```
┌────────────────────────────────────────────────────────────────────────────┐
│                           TECHNOLOGY STACK                                 │
└────────────────────────────────────────────────────────────────────────────┘

       FRONTEND                    BACKEND                    DATABASE
    ┌──────────────┐          ┌──────────────┐          ┌──────────────┐
    │   Next.js    │          │  Next.js API │          │  PostgreSQL  │
    │   (App Dir)  │◀────────▶│   Routes     │◀────────▶│              │
    │   React 18   │          │              │          │              │
    └──────────────┘          └──────────────┘          └──────────────┘
           │                         │                         │
    ┌──────────────┐          ┌──────────────┐          ┌──────────────┐
    │ Tailwind CSS │          │  NextAuth.js │          │   Prisma     │
    │  + Framer    │          │  (Auth v5)   │          │    ORM       │
    │   Motion     │          │              │          │              │
    └──────────────┘          └──────────────┘          └──────────────┘
           │                         │
    ┌──────────────┐          ┌──────────────┐
    │ Lucide Icons │          │   bcrypt     │
    │ Custom SVGs  │          │ (Passwords)  │
    └──────────────┘          └──────────────┘

FONTS: Cormorant Garamond, Dancing Script (Google Fonts)
DEPLOYMENT: Vercel (recommended)
```

---

## 📝 Summary

**PlacePrep (naaya)** is a full-stack placement preparation platform built with:

1. **Landing Page** - Premium animated UI with particle effects, light rays, and scroll animations
2. **Authentication** - Role-based access for Students and Companies using NextAuth.js
3. **Student Portal** - Practice questions, performance tracking, and analytics
4. **Company Portal** - Job posting and AI-powered candidate matching
5. **Database** - PostgreSQL with Prisma ORM for data management
6. **API Layer** - RESTful endpoints for all CRUD operations

The application follows Next.js 14 App Router conventions with route groups for organizing authenticated routes.
