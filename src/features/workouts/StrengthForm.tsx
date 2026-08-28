import { Plus } from "lucide-react";
import { useState } from "react";
import { ExerciseBlock } from "@/components/shared/ExerciseBlock";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { type Exercise, morningStrengthExercises } from "@/lib/data";
import { WhenCard } from "./WhenCard";

export function StrengthForm({ onSubmit }: { onSubmit?: () => void }) {
  const [name, setName] = useState("Morning Strength");
  const [exercises, setExercises] = useState<Exercise[]>(morningStrengthExercises);
  const [notes, setNotes] = useState("");

  const addExercise = () =>
    setExercises((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        name: "New exercise",
        goal: "3 × 10",
        sets: ["1 × 0 kg", "2 × 0 kg", "3 × 0 kg"],
      },
    ]);

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="strength-name">Workout name</Label>
        <Input
          id="strength-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-11 rounded-xl bg-card"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Exercises</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1 px-1 text-primary"
            onClick={addExercise}
          >
            <Plus className="size-3.5" />
            Add exercise
          </Button>
        </div>
        <Card>
          <CardContent className="flex flex-col gap-4 p-4">
            {exercises.map((exercise, index) => (
              <ExerciseBlock key={exercise.id} exercise={exercise} index={index} />
            ))}
          </CardContent>
        </Card>
      </div>

      <WhenCard />

      <div className="flex flex-col gap-2">
        <Label htmlFor="strength-notes">Notes</Label>
        <Textarea
          id="strength-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Add notes…"
          className="rounded-xl bg-card"
        />
      </div>
    </form>
  );
}
