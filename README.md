# FitPen

A mobile fitness app — **designed on [pen.dev](https://pen.dev), rebuilt as a working web app**. Every step of this project used **free, open-source tools only**.

![Fitness Home](exports/ndXhn.png)

## The pen.dev discovery — what we did

This repository is the end-to-end story of designing on the free pen.dev canvas and turning that design into real, running code.

### 1. Design on the pen.dev canvas

We designed **8 screens** from scratch in `layout.pen`, using pen.dev's component library and its own instance system:

| Screen | File |
| --- | --- |
| Fitness Home | `ndXhn.png` |
| Activity | `nfEUD.png` |
| Workouts | `JhGma.png` |
| Profile | `juAhk.png` |
| All Workouts | `cUPE3.png` |
| Workout Detail | `eoKFW.png` |
| Add Workout (modal) | `F6mZ4y.png` |
| Add Cardio | `peo0e.png` |

We worked atomically — reusable components (buttons, cards, switches, progress rings, tab bars) defined once and instanced everywhere, so a single edit propagated across all screens. Design tokens (colors, `Geist` + `JetBrains Mono` fonts) were kept as variables.

### 2. From pixels to a functional web app

The design was rebuilt as a real React app with a fully wired navigation graph (tab bar, pushed screens, route-driven dialog) and interactive states: search, filter tabs, time + date picking, mark-complete toggles, a settings switch, and toasts. All content runs on mock data matching the design.

## Only free tools

Everything used here is free, open-source or free-to-use — no paid services:

| Tool | Role |
| --- | --- |
| [pen.dev](https://pen.dev) | Free design canvas (`layout.pen` format, MCP + CLI) |
| [OpenCode](https://opencode.ai) | Free, open-source coding agent that drove the whole project |
| [Big Pickle](https://opencode.ai) | The free LLM model running inside OpenCode |
| [Vite](https://vite.dev) | Build tool & dev server |
| [React 19](https://react.dev) + TypeScript | UI library & typed language |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling (`@tailwindcss/vite`) |
| [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com) | Open-source UI components |
| [React Router v7](https://reactrouter.com) | Routing / navigation graph |
| [lucide-react](https://lucide.dev) | Open-source icons |
| [sonner](https://sonner.emilkowal.ski) | Toaster notifications |
| [Biome](https://biomejs.dev) | Lint + format, with first-party Tailwind rules |
| [pnpm](https://pnpm.io) | Fast, strict package manager |
| [Geist](https://vercel.com/font) & [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | Free fonts via Google Fonts |

> **A note on the AI**: the assistant we used, **OpenCode**, runs on the **Big Pickle** LLM. Staying on a free model kept the whole project at zero cost, but a more performant model would have produced even better design and code results.

## Run it

```bash
pnpm install   # install dependencies
pnpm dev       # start the dev server
```

Quality gates:

```bash
pnpm check      # Biome lint + formatting
pnpm typecheck  # TypeScript
pnpm build      # production build into dist/
```

## Project structure

```text
.
├── layout.pen            # the pen.dev design source
├── exports/              # exported PNG screen-shots
├── src/
│   ├── components/
│   │   ├── layout/       # MobileShell, TabBar, PageHeader
│   │   ├── shared/       # rings, bars, exercise blocks, session rows
│   │   └── ui/           # shadcn/ui primitives
│   ├── features/
│   │   ├── home/         # Fitness Home
│   │   ├── activity/     # Activity
│   │   ├── workouts/     # Workouts, All Workouts, Detail, Add dialog, Cardio
│   │   └── profile/      # Profile
│   ├── lib/
│   │   ├── data.ts       # mock data (sessions, steps, profile…)
│   │   ├── kindMeta.ts   # workout-type → icon/color mapping
│   │   └── utils.ts      # cn() helper
│   ├── App.tsx           # routes
│   └── main.tsx
├── index.html
└── biome.json
```

### Screen → route mapping

| Screen | Route | Component |
| --- | --- | --- |
| Fitness Home | `/` | `HomePage` |
| Activity | `/activity` | `ActivityPage` |
| Workouts | `/workouts` | `WorkoutsPage` |
| Profile | `/profile` | `ProfilePage` |
| All Workouts | `/workouts/all` | `AllWorkoutsPage` |
| Workout Detail | `/workouts/:id` | `WorkoutDetailPage` |
| Add Workout (dialog) | `/workouts/new` | `AddWorkoutDialog` |
| Add Cardio | `/workouts/cardio` | `CardioPage` |

## Screenshots gallery

All images exported from the pen.dev design (2× scale, PNG) into `exports/`.

| Fitness Home | Activity |
| --- | --- |
| ![Fitness Home](exports/ndXhn.png) | ![Activity](exports/nfEUD.png) |

| Workouts | Profile |
| --- | --- |
| ![Workouts](exports/JhGma.png) | ![Profile](exports/juAhk.png) |

| All Workouts | Workout Detail |
| --- | --- |
| ![All Workouts](exports/cUPE3.png) | ![Workout Detail](exports/eoKFW.png) |

| Add Workout (modal) | Add Cardio |
| --- | --- |
| ![Add Workout modal](exports/F6mZ4y.png) | ![Add Cardio](exports/peo0e.png) |