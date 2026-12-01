# Project title — Frontend

> DCIT 323 group project · Group **G__** · replace everything in _italics_ and delete these quoted notes when you're done.

_One or two sentences: what your app does and who it's for._

**Live site:** _https://…_
**Backend repo:** _link to your group's backend repo_
**Backend API (live):** _https://…_

## Team

| Name | Student ID | What I worked on |
| ---- | ---------- | ---------------- |
| _Name_ | _ID_ | _e.g. auth pages, dashboard_ |
| _Name_ | _ID_ | |
| _Name_ | _ID_ | |

## Tech stack

_e.g. React + TypeScript (Vite), Tailwind CSS, React Router. List what you actually use._

## Getting started

> These steps are marked. Test them on a fresh clone before the deadline.

```bash
git clone <this repo>
cd <this repo>
npm install
cp .env.example .env   # then fill in the values below
npm run dev
```

## Environment variables

> Keep secrets out of the repo: commit a `.env.example` with the names only, never your real `.env`.

| Variable | What it's for | Example |
| -------- | ------------- | ------- |
| _`VITE_API_URL`_ | _URL of the backend API_ | _`http://localhost:5000`_ |

## Features

- _Sign up / log in_
- _…_

## Screenshots

_Add a few screenshots of the main pages, on desktop and on a phone._

## Deployment

_Where it's hosted and how to deploy it (e.g. Vercel, Netlify), including the environment variables set there._

---

## How we work (read this before your first commit)

**Your commits are how your contribution is measured.**

- Commit your own work, from your own GitHub account, often and with clear messages.
- Spread your work over several days; a pile of commits on the last night doesn't help you.
- Commits that only change this README, merge commits and empty commits are **not counted**.

**Use branches and pull requests. Don't push straight to `main`.**

1. Create a branch named `feat/<feature>-<your-name>`, e.g. `feat/login-page-ama`.
2. Commit your work on it and push.
3. Open a pull request into `main` that says what you did.
4. A **team-mate** reviews it and merges it. Don't merge your own pull requests.

**Never commit secrets.** `.env` files, API keys and database passwords stay out of the repo. Make sure `.env` is in your `.gitignore` before your first commit.
