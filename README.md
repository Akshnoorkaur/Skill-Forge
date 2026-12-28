# SkillForge — Smart Career Roadmap & Readiness Platform

SkillForge is a full-stack career planning and learning readiness web application built for students who want to turn scattered tutorials into a clear, measurable roadmap toward placement readiness.

- **Live Frontend**: https://skill-forge-pi-two.vercel.app/
- **Backend API**: Deployed on Railway (Express + MySQL)

---

## Problem Statement

Students often jump between unstructured videos and courses without knowing:
- Which core skills are actually missing for their target role.
- How close they are to being job-ready.
- What sequence of lessons, assessments, and projects to complete next.

SkillForge solves this with a centralized platform combining interactive **skill gap previews**, **structured roadmaps**, **course enrollment**, **timed skill assessments**, **learning analytics**, and **achievement badges**.

---

## System Architecture

```mermaid
flowchart LR
    A["React + Vite SPA (Vercel)"] -->|"REST API + Bearer JWT"| B["Express 5 API (Railway)"]
    B -->|"Parameterized SQL Pool"| C[("MySQL Database")]
    B --> D["Auth Middleware (HS256 JWT + Rate Limiter)"]
    A --> E["Interactive UI: Skill Orbit, Gap Tool, Charts"]
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router v7, Chart.js, Custom Responsive CSS, Inline SVG Icons |
| **Backend** | Node.js, Express 5, MySQL2 Connection Pool, `bcrypt`, Built-in `crypto` HS256 JWT |
| **Hosting** | Vercel (Frontend SPA with rewrite config), Railway (Backend API & MySQL) |

---

## Key Features

- **Interactive Landing Page (`/`)**: Live Skill Orbit, Career Track switcher, Dashboard Preview, clickable Skill Gap Analysis chips updating readiness % in real time, Feature detail modals, Contact modal, and FAQ/About/Privacy/Terms modals.
- **Fully Responsive Mobile UI**: Single-row fixed header with slide-out navigation drawer on the landing page, percentage-based concentric Skill Orbit (zero collisions on `375px–1920px`), and a collapsible slide-out dashboard sidebar drawer below `960px`.
- **Secure Authentication (`/signup`, `/login`, `/forgot`)**: Password hashing with `bcrypt`, signed **HS256 JWT** sessions, auto-enrollment rollback on registration failure, show/hide password toggles, and Remember Me persistence.
- **Career Dashboard (`/dashboard`)**: Live learning stats, overall readiness progress, enrolled courses, and recent activity.
- **Courses & Lessons (`/courses`, `/course/:courseId`, `/course/:courseId/lesson/:lessonId`)**: Browse catalog, enroll/unenroll, view lessons, and record completion + active learning time.
- **Career Roadmap (`/roadmap`)**: Dynamic phase progress tracking (`Completed`, `In Progress`, `Upcoming`) with toggleable completion.
- **Timed Skill Assessments (`/assessment`)**: MySQL-backed quiz engine that never exposes answer keys to the client before submission and grades responses server-side.
- **Personalized SkillForge AI Mentor**: Floating glassmorphic AI assistant available on every logged-in page — analyzes the student's real MySQL progress, enrolled courses, and quiz scores to suggest next steps, roadmaps, portfolio projects, and interview prep (supports `GEMINI_API_KEY` with a built-in smart mentor engine fallback).
- **Complete Settings & Strong Password Policy (`/settings`)**: Working **Edit Profile**, **Change Password** (enforced on both frontend & backend: min 8 characters, uppercase, lowercase, and numbers with live checklist), **Notification Preferences**, **Privacy Settings**, and **Appearance** preferences saved in MySQL (`user_preferences`).
- **Learning Insights, Progress, Achievements & Recommendations**: Real-time charts (`Chart.js`), milestone badges, and personalized next-step suggestions.

---

## Security & Engineering Highlights

- **JWT Authentication (`backend/middleware/auth.js`)**: RFC 7519 HS256 tokens signed with `JWT_SECRET` and verified using `crypto.timingSafeEqual`.
- **Ownership Authorization (IDOR Protection)**: `requireSelf` ensures authenticated users can only access or modify their own profile, enrollments, progress, achievements, and assessment results (`403 Forbidden` otherwise).
- **Brute-Force Protection**: In-memory rate limiter on `/api/auth/login` and `/api/auth/register`.
- **SQL Injection Prevention**: Parameterized queries (`?`) across every database query.
- **Security Headers & CORS**: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `X-XSS-Protection`, and explicit CORS origin allowlist.
- **Centralized Frontend API Client (`src/services/api.js`)**: Single `apiFetch` helper reading `VITE_API_URL`, automatically attaching `Authorization: Bearer <token>`, and handling expired `401` sessions cleanly.
- **Server-Side Grading**: Assessment question endpoints exclude `correct_option` so answers cannot be inspected from DevTools.

---

## API Endpoints Overview

| Route | Auth | Description |
|---|---|---|
| `GET /` | Public | API health check |
| `POST /api/auth/register` | Public (Rate-limited) | Register user, auto-enroll courses, return JWT |
| `POST /api/auth/login` | Public (Rate-limited) | Authenticate user and return JWT |
| `GET /api/auth/profile/:userId` | JWT + Self | Fetch logged-in user profile |
| `GET /api/users/me` | JWT | Fetch authenticated user record |
| `GET /api/courses` | Public | List available courses |
| `GET /api/courses/:courseId/lessons` | Public | List syllabus lessons for a course |
| `GET /api/courses/enrolled/:userId` | JWT + Self | List user enrollments & progress |
| `POST /api/courses/enroll` | JWT + Self | Enroll in a course |
| `DELETE /api/courses/unenroll` | JWT + Self | Unenroll and clear course progress |
| `POST /api/courses/complete-lesson` | JWT + Self | Mark lesson complete & update progress |
| `GET /api/progress/:userId` | JWT + Self | Fetch student progress summary |
| `GET /api/achievements/:userId` | JWT + Self | Fetch earned achievement badges |
| `GET /api/assessment` | Public | List available skill assessments |
| `GET /api/assessment/:id/questions` | Public | Fetch assessment questions (no answer keys) |
| `POST /api/assessment/submit` | JWT + Self | Submit answers for server-side grading |
| `GET /api/assessment/results/:userId` | JWT + Self | Fetch past assessment results |

---

## Environment Variables

### Frontend (Vercel / `.env`)
```env
VITE_API_URL=https://skill-forge-production-181091f8.up.railway.app
```

### Backend (Railway / `backend/.env`)
```env
PORT=5001
DB_HOST=your_mysql_host
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
FRONTEND_URL=https://skill-forge-pi-two.vercel.app
JWT_SECRET=a_long_random_secret_string
# Optional: enables live Gemini 2.0 Flash responses inside SkillForge AI Mentor
GEMINI_API_KEY=your_gemini_api_key_optional
```

---

## Local Development

```bash
# 1. Install and run frontend
npm install
npm run dev

# 2. Install and run backend
cd backend
npm install
npm start
```

---

## Suggested Live Demo Flow

1. **Landing Page (`/`)**: Showcase the Skill Orbit, switch Career Tracks, toggle Skill Gap chips live, and resize to phone width (`375px`) to highlight zero mobile collisions.
2. **Authentication (`/signup` → `/login`)**: Register/log in showing `bcrypt` hashing + JWT token issuance.
3. **Dashboard & Learning (`/dashboard`, `/courses`, `/learning`)**: Show live MySQL stats, course enrollment, and collapsible mobile sidebar.
4. **Career Roadmap (`/roadmap`)**: Mark a phase complete and show dynamic progress percentage updates.
5. **Timed Skill Assessment (`/assessment`)**: Complete a quiz to demonstrate server-side grading (no answer key leaked in network tab).
6. **Insights & Achievements (`/learning-insights`, `/achievements`)**: Display visual charts and unlocked badges.
