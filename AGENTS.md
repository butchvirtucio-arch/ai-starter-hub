# Agent Roles — AI Starter Hub

Separate product from Cognos Academy. Content lives in `src/data/*.ts`.

## Content Strategist

Refine learner and business copy in `src/data/site.ts`, course summaries, and template ROI hints. Tone: clear, practical, no hype.

## Curriculum Architect

Expand courses, labs, and quizzes in `src/data/courses.ts` and `src/data/quizzes.ts`. Keep beginner → applied progression.

## Business Workflow Lead

Add onboarding templates and integration notes in `src/data/templates.ts`. Prefer PH/SEA SME examples.

## UI / Design Lead

Preserve teal/ink brand tokens in `src/app/globals.css`. Mobile tab bar and dual-mode switcher are core UX.

## Working conventions

1. Do not modify sibling projects (`cognitive-frontier-academy`, etc.).
2. Run `npm run build` and `npm run lint` before committing.
3. Prefer data files over hardcoded catalog content.
