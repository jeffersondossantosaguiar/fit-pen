import { Activity, Dumbbell, Home, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/activity", label: "Activity", icon: Activity, end: false },
  { to: "/workouts", label: "Workouts", icon: Dumbbell, end: false },
  { to: "/profile", label: "Profile", icon: User, end: false },
];

export function TabBar() {
  return (
    <nav className="flex h-16 shrink-0 items-stretch justify-around border-t border-border bg-card">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground",
              isActive && "text-primary",
            )
          }
        >
          <Icon className="size-5" strokeWidth={2} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
