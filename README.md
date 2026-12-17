# FixMyUG - Frontend

DCIT 323 group project. Group **G51** Prime Dev.

The web interface for FixMyUG, a campus facility reporting app for the University of Ghana. Students can report broken things on campus and track when they get fixed.

**Live site:** https://fixmyug-frontend-alpha.vercel.app
**Backend repo:** https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g51-backend
**Backend API (live):** https://fixmyug-backend-1.onrender.com/api

## Team

| Name | Student ID | What I worked on |
| ---- | ---------- | ---------------- |
| Dennis Abinga | 22393937 | Auth pages, reports list, new report form, routing |
| Winner Dadzie | 22373939 | Report detail page, comments UI |
| Michael Gyebi | 22372114 | Dashboard, status/priority badges |
| Bartah Mohammed Arimeyaw | 22400499 | Navbar, mobile responsive layout |
| Peter Boame | 22363563 | Home landing page, protected routes |

## Tech stack

React 19 with TypeScript (Vite). Tailwind CSS v4 for styling. React Router for navigation. Axios for API calls. Lucide React for icons. React Hot Toast for notifications.

## Getting started

```bash
git clone <this repo>
cd dcit323-project-g51-frontend
npm install
cp .env.example .env   # then fill in the value below
npm run dev
```

The app starts on http://localhost:5173. Make sure the backend is running too.

## Environment variables

| Variable | What it's for | Example |
| -------- | ------------- | ------- |
| VITE_API_URL | URL of the backend API | http://localhost:5000/api |

## Features

- Sign up and log in with email and password
- Submit reports for broken facilities (pick category, building, room, priority)
- Browse all reports with search, filters by status/category, and pagination
- View report details with location info and comment thread
- Add comments on reports
- Admin dashboard with stats (total, pending, in-progress, resolved)
- Admin can change report status and assign to maintenance staff
- Responsive design that works on phone, tablet and desktop

## Screenshots

Landing page:
![Home](screenshots/home.png)

Reports list:
![Reports](screenshots/reports.png)

New report form:
![New Report](screenshots/new-report.png)

Report detail:
![Detail](screenshots/detail.png)

## Deployment

Hosted on Vercel (free tier). The only environment variable is VITE_API_URL pointing to the Render backend. Pushes to main auto-deploy.

---

## How we work (read this before your first commit)

**Your commits are how your contribution is measured.**

- Commit your own work, from your own GitHub account, often and with clear messages.
- Spread your work over several days; a pile of commits on the last night doesn't help you.
- Commits that only change this README, merge commits and empty commits are **not counted**.

**Use branches and pull requests. Don't push straight to `main`.**

1. Create a branch named `feat/<feature>-<your-name>`, e.g. `feat/auth-pages-kofi`.
2. Commit your work on it and push.
3. Open a pull request into `main` that says what you did.
4. A **team-mate** reviews it and merges it. Don't merge your own pull requests.

**Never commit secrets.** `.env` files, API keys and database passwords stay out of the repo. Make sure `.env` is in your `.gitignore` before your first commit.
