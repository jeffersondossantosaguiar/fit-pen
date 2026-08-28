import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { WhenCard } from "./WhenCard";

const INTENSITY = ["Easy", "Moderate", "Hard"] as const;
type Intensity = (typeof INTENSITY)[number];

export function CardioForm({ onSubmit }: { onSubmit?: () => void }) {
  const [name, setName] = useState("Evening Run");
  const [distance, setDistance] = useState("5.0");
  const [duration, setDuration] = useState("35");
  const [pace, setPace] = useState("7:00");
  const [intensity, setIntensity] = useState<Intensity>("Moderate");
  const [notes, setNotes] = useState("");

  const metrics = [
    { label: "Distance (km)", value: distance, onChange: setDistance },
    { label: "Duration (min)", value: duration, onChange: setDuration },
    { label: "Pace (/km)", value: pace, onChange: setPace },
  ];

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="cardio-name">Workout name</Label>
        <Input
          id="cardio-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-11 rounded-xl bg-card"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col gap-1.5">
            <Label className="text-xs text-muted-foreground">{metric.label}</Label>
            <Input
              inputMode="decimal"
              value={metric.value}
              onChange={(event) => metric.onChange(event.target.value)}
              className="h-11 rounded-xl bg-card text-center font-mono"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Intensity</Label>
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-secondary p-1.5">
          {INTENSITY.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setIntensity(option)}
              className={cn(
                "rounded-xl py-2.5 text-sm font-medium transition-colors",
                intensity === option
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <WhenCard defaultTime="6:30 PM" />

      <div className="flex flex-col gap-2">
        <Label htmlFor="cardio-notes">Notes</Label>
        <Textarea
          id="cardio-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Add notes…"
          className="rounded-xl bg-card"
        />
      </div>
    </form>
  );
}
