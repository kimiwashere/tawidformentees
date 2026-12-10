# Tawid — mentee app

Web build of the "Tawid mentee app screens" design: a phone-width React app (Vite + React + TypeScript + React Router).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Live site (GitHub Pages)

Every push to `main` builds the app and publishes it to https://kimiwashere.github.io/tawidformentees/ (see `.github/workflows/deploy.yml`).
There, screens sit after a `#`, e.g. `/#/events` or `/#/brand`.

One-time setup: the repo must be public (or on a paid GitHub plan), and Settings → Pages → Source must be **GitHub Actions**.

## Routes

| Flow | Route |
| --- | --- |
| Onboarding | `/` → `/onboarding/role` → `/onboarding/school` (students only) → `/onboarding/region` → `/onboarding/confirm` → `/mentors` |
| Learn and belong | `/forum`, `/forum/:id`, `/events`, `/events/:id`, `/communities`, `/communities/:id` |
| Talk to a mentor | `/chat` → `/schedule` → `/call` |
| Brand guide | `/brand` (desktop page) |

## Layout

- `src/theme/tokens.css`: Tawid design tokens as CSS variables (from the design system's `tokens.json`). Light only.
- `src/components/`: shared UI (`Button`, `IconButton`, `Icon`, `Avatar`/`AvatarStack`, `Tag`, `ChipGroup`, `ChoiceList`, `Card`, `InfoList`, `Cover`, `DateBadge`, `StepHeader`, `TabBar`, `ActionBar`, `PersonHeader`, `Screen`, brand `Mark`/`Lockup`/`AppIcon`). Each has its own CSS file next to it.
- `src/screens/`: one file per screen, with shared CSS per flow (`onboarding.css`, `discover.css`, `talk.css`).
- `src/data/`: sample content (`content.ts`) and the onboarding answers (`onboarding.ts` + `OnboardingProvider.tsx`).

Content is static sample data; there is no backend yet.
