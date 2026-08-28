import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProgressRing, WeeklyBars } from "@/components/shared/Charts";
import { SessionRow } from "@/components/shared/SessionRow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { stepGoal, todayPlan, weekDays, weeklySteps } from "@/lib/data";

export function HomePage() {
  return (
    <div className="space-y-5 p-5 pb-8">
      <PageHeader title="FitPen" subtitle="Fri, Aug 28" />

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Today&apos;s Activity</CardTitle>
          <Badge className="bg-success/10 text-success">
            {Math.round((stepGoal.steps / stepGoal.goal) * 100)}% of goal
          </Badge>
        </CardHeader>
        <CardContent className="flex items-center gap-5">
          <ProgressRing value={Math.round((stepGoal.steps / stepGoal.goal) * 100)} />
          <div className="grid flex-1 grid-cols-1 gap-3">
            <div className="flex items-end justify-between border-b border-border pb-2">
              <span className="text-sm text-muted-foreground">Steps</span>
              <span className="font-mono text-lg font-semibold tabular-nums">
                {stepGoal.steps.toLocaleString()}
              </span>
            </div>
            <div className="flex items-end justify-between border-b border-border pb-2">
              <span className="text-sm text-muted-foreground">Active kcal</span>
              <span className="font-mono text-lg font-semibold tabular-nums">
                {stepGoal.activeKcal}
              </span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-sm text-muted-foreground">Minutes</span>
              <span className="font-mono text-lg font-semibold tabular-nums">
                {stepGoal.minutes}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">This Week</CardTitle>
          <span className="font-mono text-xs text-muted-foreground">Aug 24 – 30</span>
        </CardHeader>
        <CardContent>
          <WeeklyBars values={weeklySteps} labels={weekDays} highlight={4} />
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
            <span>
              Avg <span className="font-mono font-semibold text-card-foreground">7.8k</span> steps
            </span>
            <span className="font-mono text-success">+12%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Today&apos;s Plan</CardTitle>
          <Button asChild variant="ghost" size="sm" className="gap-1 pr-0">
            <Link to="/workouts/all">
              View all
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-1">
          {todayPlan.map((session) => (
            <SessionRow
              key={session.id}
              session={session}
              to={`/workouts/${session.id}`}
              meta={`${session.time} · ${session.kind}`}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
