import { ArrowRight, ChevronRight, Dumbbell, Plus, Search, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader, SegmentedControl } from "@/components/layout/PageHeader";
import { ExerciseBlock } from "@/components/shared/ExerciseBlock";
import { SessionRow } from "@/components/shared/SessionRow";
import { TypeBubble } from "@/components/shared/TypeBubble";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatDuration, type Session, sessions, todayPlan, weekTotal } from "@/lib/data";

const FILTERS = ["All", "Strength", "HIIT", "Run", "Yoga"] as const;
type Filter = (typeof FILTERS)[number];

export function WorkoutsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = sessions.filter(
    (session) =>
      (filter === "All" || session.kind === filter) &&
      session.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex min-h-full flex-col gap-5 p-5 pb-6">
      <PageHeader
        title="Workouts"
        subtitle={`${weekTotal.sessions} this week · ${formatDuration(weekTotal.minutes)}`}
      />

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workouts"
          className="h-11 rounded-2xl bg-card pl-9"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <SegmentedControl<Filter>
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          className="flex-1"
        />
        <Button asChild variant="ghost" size="sm" className="shrink-0 gap-1 pr-0">
          <Link to="/workouts/cardio">
            <Plus className="size-3.5" />
            Add cardio
          </Link>
        </Button>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Today&apos;s Plan</h2>
        {todayPlan.map((session) => (
          <TodayCard key={session.id} session={session} />
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-muted-foreground">This Week</h2>
          <Badge variant="secondary" className="font-mono">
            {formatDuration(weekTotal.minutes)}
          </Badge>
        </div>
        <Card>
          <CardContent className="flex flex-col p-2 pt-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                No sessions match your search.
              </p>
            ) : (
              filtered.map((session, index) => (
                <div key={session.id}>
                  <SessionRow session={session} to={`/workouts/${session.id}`} />
                  {index < filtered.length - 1 ? <Separator className="mx-3 my-1" /> : null}
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </section>

      <Button asChild variant="ghost" className="w-full gap-1.5">
        <Link to="/workouts/all">
          View all workouts
          <ArrowRight className="size-4" />
        </Link>
      </Button>

      <div className="sticky bottom-4 z-10 ml-auto mt-auto">
        <Button
          size="icon"
          className="size-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary"
          asChild
        >
          <Link to="/workouts/new" aria-label="Add workout">
            <Plus className="size-6" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

function TodayCard({ session }: { session: Session }) {
  const Icon = session.kind === "HIIT" ? Zap : session.exercises ? Dumbbell : Dumbbell;
  return (
    <Link to={`/workouts/${session.id}`} className="block">
      <Card className="rounded-2xl bg-card transition-colors hover:bg-muted/40">
        <CardContent className="flex flex-col gap-3 p-3.5">
          <div className="flex items-center gap-3">
            <TypeBubble kind={session.kind} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{session.name}</p>
              <p className="text-xs text-muted-foreground">
                Today · {session.time} · {session.kind}
              </p>
            </div>
            <ChevronRight className="size-4 text-muted-foreground" />
          </div>
          <Separator />
          {session.exercises ? (
            <div className="space-y-3">
              {session.exercises.map((exercise, index) => (
                <ExerciseBlock key={exercise.id} exercise={exercise} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 px-1 py-1">
              <Icon className="size-4 text-warning" />
              <p className="text-xs text-muted-foreground">
                Intervals · 20s on / 40s recovery · no equipment
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
