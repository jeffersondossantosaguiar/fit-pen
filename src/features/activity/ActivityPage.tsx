import { Flame } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { WeeklyBars } from "@/components/shared/Charts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { activity, formatDuration, sessions, stepGoal, weekDays, weeklySteps } from "@/lib/data";

export function ActivityPage() {
  const percent = Math.round((stepGoal.steps / stepGoal.goal) * 100);
  return (
    <div className="space-y-5 p-5 pb-8">
      <PageHeader title="Activity" subtitle={activity.range} />

      <Alert className="border-success/30 bg-success/10 text-success">
        <Flame className="size-4" />
        <AlertTitle className="font-medium">{activity.streak.title}</AlertTitle>
        <AlertDescription>{activity.streak.note}</AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Step Goal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Progress value={percent} className="h-2.5" />
          <div className="flex items-center justify-between text-sm">
            <span className="font-mono font-semibold tabular-nums">
              {stepGoal.steps.toLocaleString()}{" "}
              <span className="font-sans font-normal text-muted-foreground">steps</span>
            </span>
            <span className="font-mono text-muted-foreground tabular-nums">
              / {stepGoal.goal.toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Weekly Steps</CardTitle>
          <Badge variant="secondary" className="font-mono">
            Avg {activity.avgSteps}
          </Badge>
        </CardHeader>
        <CardContent>
          <WeeklyBars values={weeklySteps} labels={weekDays} highlight={4} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">This Month</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 divide-x divide-border">
          <div className="px-2 text-center">
            <p className="font-mono text-xl font-semibold tabular-nums">
              {activity.month.activeDays}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Active days</p>
          </div>
          <div className="px-2 text-center">
            <p className="font-mono text-xl font-semibold tabular-nums">
              {activity.month.totalTime}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Total time</p>
          </div>
          <div className="px-2 text-center">
            <div className="flex items-center justify-center gap-1">
              <span className="font-mono text-xl font-semibold tabular-nums">
                {activity.month.avgSteps}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Avg steps</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Activity Breakdown</CardTitle>
          <span className="font-mono text-xs text-muted-foreground">5 sessions</span>
        </CardHeader>
        <CardContent className="flex flex-col">
          <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 px-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            <span>Workout</span>
            <span className="text-right">Time</span>
            <span className="w-12 text-right">Kcal</span>
          </div>
          <Separator className="my-2" />
          <div className="flex flex-col">
            {sessions.map((session) => (
              <ReactRow key={session.id} session={session} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ReactRow({
  session,
}: {
  session: { name: string; day: string; minutes: number; kcal: number };
}) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 py-2 text-sm">
      <span className="truncate pr-2 font-medium">
        {session.name} <span className="text-muted-foreground">· {session.day}</span>
      </span>
      <span className="font-mono text-xs text-muted-foreground tabular-nums">
        {formatDuration(session.minutes)}
      </span>
      <span className="w-12 text-right font-mono text-xs text-muted-foreground tabular-nums">
        {session.kcal}
      </span>
    </div>
  );
}
