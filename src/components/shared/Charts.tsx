import { cn } from "@/lib/utils";

export function ProgressRing({ value }: { value: number }) {
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - Math.min(value, 100) / 100);
  return (
    <div className="relative size-24 shrink-0">
      <svg viewBox="0 0 100 100" className="size-24 -rotate-90">
        <title>{value}% of daily step goal</title>
        <circle cx={50} cy={50} r={r} fill="none" stroke="var(--secondary)" strokeWidth={10} />
        <circle
          cx={50}
          cy={50}
          r={r}
          fill="none"
          stroke="var(--success)"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg font-semibold leading-none">{value}%</span>
        <span className="mt-1 text-[10px] text-muted-foreground">of goal</span>
      </div>
    </div>
  );
}

export function WeeklyBars({
  values,
  labels,
  highlight,
  className,
}: {
  values: readonly number[];
  labels: readonly string[];
  highlight?: number;
  className?: string;
}) {
  const max = Math.max(...values);
  return (
    <div className={cn("flex items-end gap-2", className)}>
      {values.map((value, index) => (
        <div
          key={`${labels[index]}-${value}`}
          className="flex flex-1 flex-col items-center gap-1.5"
        >
          <div className="flex h-24 w-full items-end rounded-full bg-secondary">
            <div
              className={cn(
                "w-full rounded-full transition-colors",
                index === highlight ? "bg-success" : "bg-secondary-foreground/15",
              )}
              style={{ height: `${(value / max) * 100}%` }}
            />
          </div>
          <span
            className={cn(
              "text-[10px] font-medium text-muted-foreground",
              index === highlight && "text-success",
            )}
          >
            {labels[index]}
          </span>
        </div>
      ))}
    </div>
  );
}
