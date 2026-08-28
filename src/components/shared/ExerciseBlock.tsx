import type { Exercise } from "@/lib/data";

export function ExerciseBlock({ exercise, index }: { exercise: Exercise; index: number }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-muted-foreground">
          {index + 1}
        </div>
        <p className="flex-1 text-sm font-medium">{exercise.name}</p>
        <span className="font-mono text-xs text-muted-foreground">{exercise.goal}</span>
      </div>
      <div className="flex flex-wrap gap-1.5 pl-10">
        {exercise.sets.map((set) => (
          <span
            key={set}
            className="rounded-lg bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium text-card-foreground"
          >
            {set}
          </span>
        ))}
      </div>
    </div>
  );
}
