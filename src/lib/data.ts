export type Kind = "Strength" | "HIIT" | "Run" | "Yoga";

export type Exercise = {
  id: string;
  name: string;
  goal: string;
  sets: string[];
};

export type Session = {
  id: string;
  name: string;
  kind: Kind;
  minutes: number;
  kcal: number;
  day: string;
  time?: string;
  description?: string;
  exercises?: Exercise[];
};

export const stepGoal = {
  steps: 8542,
  goal: 10_000,
  activeKcal: 486,
  minutes: 61,
};

export const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
export const weeklySteps = [6200, 8400, 7300, 9200, 8542, 6800, 7900];

export const morningStrengthExercises: Exercise[] = [
  {
    id: "ex1",
    name: "Bench Press",
    goal: "3 × 12",
    sets: ["1 × 12 · 45 kg", "2 × 12 · 47.5 kg", "3 × 12 · 50 kg"],
  },
  {
    id: "ex2",
    name: "Lat Pulldown",
    goal: "3 × 12",
    sets: ["1 × 10 · 50 kg", "2 × 10 · 52.5 kg", "3 × 10 · 55 kg"],
  },
  {
    id: "ex3",
    name: "Plank Set",
    goal: "3 × 60s",
    sets: ["1 × 60s", "2 × 60s", "3 × 60s"],
  },
];

export const sessions: Session[] = [
  {
    id: "mon",
    name: "Morning Strength",
    kind: "Strength",
    minutes: 45,
    kcal: 320,
    day: "Mon",
    description: "Chest & back",
    exercises: morningStrengthExercises,
  },
  {
    id: "tue",
    name: "HIIT Intervals",
    kind: "HIIT",
    minutes: 30,
    kcal: 285,
    day: "Tue",
  },
  {
    id: "thu",
    name: "Evening Run",
    kind: "Run",
    minutes: 35,
    kcal: 410,
    day: "Thu",
  },
  {
    id: "fri",
    name: "Morning Strength",
    kind: "Strength",
    minutes: 45,
    kcal: 330,
    day: "Fri",
    description: "Chest & back",
    exercises: morningStrengthExercises,
  },
  {
    id: "sat",
    name: "Yoga Flow",
    kind: "Yoga",
    minutes: 40,
    kcal: 150,
    day: "Sat",
  },
];

export const todayPlan: Session[] = [
  { ...sessions[3], time: "7:00 AM" },
  {
    id: "hiit-today",
    name: "HIIT Intervals",
    kind: "HIIT",
    minutes: 30,
    kcal: 285,
    day: "Fri",
    time: "6:30 PM",
  },
];

export const weekTotal = {
  sessions: sessions.length,
  minutes: sessions.reduce((a, s) => a + s.minutes, 0),
  kcal: sessions.reduce((a, s) => a + s.kcal, 0),
};

export const activity = {
  range: "Aug 24 – 30",
  weekPercent: "+12%",
  avgSteps: "7.8k",
  streak: {
    title: "7-day streak",
    note: "Best week in 3 months. Keep it moving!",
  },
  month: {
    activeDays: 21,
    totalTime: "12h 40m",
    avgSteps: "7.8k",
  },
};

export const profile = {
  name: "Alex Rivera",
  memberSince: "Mar 2024",
  stats: [
    { label: "This month", value: "12h 40m" },
    { label: "Workouts", value: "18" },
    { label: "Personal bests", value: "6" },
  ],
  settings: [
    { icon: "account", label: "Account" },
    { icon: "notifications", label: "Notifications" },
    { icon: "appearance", label: "Appearance" },
    { icon: "units", label: "Units & privacy" },
    { icon: "about", label: "About" },
  ],
  version: "FitPen v1.1.0 · Built with pen.dev",
};

export const timeOptions = ["6:30 AM", "7:00 AM", "9:00 AM", "12:00 PM", "5:30 PM", "6:30 PM"];

export const augustWeeks: (number | null)[][] = [
  [null, null, null, null, null, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 30],
  [31, null, null, null, null, null, null],
];

export const formatDuration = (minutes: number) =>
  minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`;
