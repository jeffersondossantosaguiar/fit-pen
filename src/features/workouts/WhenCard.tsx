import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { augustWeeks, timeOptions } from "@/lib/data";
import { cn } from "@/lib/utils";

const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export function WhenCard({ defaultTime = "7:00 AM" }: { defaultTime?: string }) {
  const [time, setTime] = useState(defaultTime);

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">When</h3>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAY_LABELS.map((label) => (
            <span
              key={label}
              className="py-0.5 font-mono text-[10px] font-medium uppercase text-muted-foreground"
            >
              {label}
            </span>
          ))}
          {augustWeeks.map((week, weekIndex) =>
            week.map((day, cellIndex) => (
              <span
                key={day ?? `${weekIndex}-${cellIndex}`}
                className="flex h-9 items-center justify-center"
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full font-mono text-sm",
                    !day && "invisible",
                    day === 28 && "bg-accent text-accent-foreground",
                    day && day !== 28 && "text-card-foreground",
                  )}
                >
                  {day}
                </span>
              </span>
            )),
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {timeOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setTime(option)}
              className={cn(
                "rounded-2xl border px-3 py-2 text-sm font-medium transition-colors",
                time === option
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-card-foreground hover:bg-muted",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
