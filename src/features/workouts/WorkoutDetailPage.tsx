import { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { BackHeader } from "@/components/layout/PageHeader";
import { ExerciseBlock } from "@/components/shared/ExerciseBlock";
import { TypeBubble } from "@/components/shared/TypeBubble";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatDuration, sessions } from "@/lib/data";
import { cn } from "@/lib/utils";

export function WorkoutDetailPage() {
  const { id } = useParams();
  const session = sessions.find((s) => s.id === id);
  const [completed, setCompleted] = useState(false);

  if (!session) {
    return (
      <div className="flex min-h-full flex-col items-start justify-center gap-3 p-5">
        <BackHeader title="Workout not found" />
        <p className="text-sm text-muted-foreground">This session doesn&apos;t exist.</p>
      </div>
    );
  }

  const date = session.day === "Fri" ? "Fri, Aug 28" : `This ${session.day}`;

  return (
    <div className="flex min-h-full flex-col gap-5 p-5 pb-8">
      <BackHeader
        title={session.name}
        subtitle={`${session.kind} · ${session.description ?? "Strength & conditioning"}`}
      />

      <Card>
        <CardContent className="flex flex-col gap-4 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {date} · {session.time ?? "flexible"}
            </span>
            <Badge className={cn(completed && "bg-success text-success-foreground")}>
              {completed ? "Completed" : "Scheduled"}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <TypeBubble kind={session.kind} className="size-12 rounded-2xl" />
            <div>
              <p className="text-base font-semibold">{session.name}</p>
              <p className="text-xs text-muted-foreground">
                {formatDuration(session.minutes)} min · ~{session.kcal} kcal
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Exercises</CardTitle>
          {session.exercises ? (
            <Badge variant="secondary" className="font-mono">
              {session.exercises.length} exercises
            </Badge>
          ) : null}
        </CardHeader>
        <CardContent>
          {session.exercises?.length ? (
            <div className="flex flex-col gap-4">
              {session.exercises.map((exercise, index) => (
                <div key={exercise.id}>
                  <ExerciseBlock exercise={exercise} index={index} />
                  {index < (session.exercises?.length ?? 0) - 1 ? (
                    <Separator className="my-4" />
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No exercise details for this session yet.
            </p>
          )}
        </CardContent>
      </Card>

      <Button
        className="h-12 w-full rounded-2xl text-base"
        onClick={() => {
          setCompleted((value) => !value);
          toast(completed ? "Marked as scheduled" : "Marked complete");
        }}
      >
        {completed ? "Undo complete" : "Mark complete"}
      </Button>
    </div>
  );
}
