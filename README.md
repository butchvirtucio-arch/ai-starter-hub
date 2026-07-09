# AI Starter Hub

Unified beginner AI learning + business AI onboarding platform.

**This is a new, separate product** from Cognos Academy / Cognitive Frontier Academy. It lives at:

`/Users/butchvirtucio/Projects/ai-starter-hub`

Existing projects were not modified.

## What it is

A dual-mode website (mobile-first) where:

- **Learners** get guided courses, labs, quizzes, ethics basics, and an AI tutor companion
- **Business owners** get onboarding templates (HR, CS, marketing), ROI calculator, analytics snapshot, and integration guides
- **Shared** features include personalized paths, community Q&A, template marketplace, and webinars

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Run locally

```bash
cd /Users/butchvirtucio/Projects/ai-starter-hub
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description        |
|----------------|--------------------|
| `npm run dev`  | Dev server         |
| `npm run build`| Production build   |
| `npm run start`| Serve production   |
| `npm run lint` | ESLint             |

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Landing + Learner/Business switcher |
| `/learn` | Beginner hub, paths, tutor, quiz |
| `/learn/[slug]` | Course detail |
| `/business` | Templates, ROI, dashboard |
| `/business/[slug]` | Template detail |
| `/community` | Q&A, marketplace, webinars |
| `/pricing` | Free / Pro / Enterprise |

## Content

Edit data files (not hardcoded JSX) for catalog content:

- `src/data/courses.ts`
- `src/data/templates.ts`
- `src/data/pricing.ts`
- `src/data/community.ts`
- `src/data/quizzes.ts`
- `src/data/site.ts`

## Positioning

Fills the gap between corporate LMS platforms (Operandio, Docebo, Absorb) and beginner MOOCs (Google, IBM, Udemy) with one branded hub for learning **and** applying AI—especially for SMEs in the Philippines and Southeast Asia.

## Next steps (not in this MVP)

- Auth + persisted progress
- Real AI tutor API
- Push notifications / PWA install
- Payments (Pro tier)
- Native mobile shell (React Native / Expo) wrapping the same APIs
