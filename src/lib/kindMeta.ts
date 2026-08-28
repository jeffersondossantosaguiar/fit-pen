import { Activity, Dumbbell, Leaf, type LucideIcon, Zap } from "lucide-react";
import type { Kind } from "./data";

export const kindMeta: Record<Kind, { icon: LucideIcon; bubble: string; chip: string }> = {
  Strength: {
    icon: Dumbbell,
    bubble: "bg-success text-success-foreground",
    chip: "bg-success/10 text-success",
  },
  HIIT: {
    icon: Zap,
    bubble: "bg-warning text-warning-foreground",
    chip: "bg-warning/10 text-warning",
  },
  Run: {
    icon: Activity,
    bubble: "bg-info text-info-foreground",
    chip: "bg-info/10 text-info",
  },
  Yoga: {
    icon: Leaf,
    bubble: "bg-secondary text-muted-foreground",
    chip: "bg-secondary text-muted-foreground",
  },
};
