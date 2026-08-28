import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BackHeader } from "@/components/layout/PageHeader";
import { SessionRow } from "@/components/shared/SessionRow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatDuration, sessions, weekTotal } from "@/lib/data";

export function AllWorkoutsPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      sessions.filter((session) => session.name.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <div className="flex min-h-full flex-col gap-5 p-5 pb-8">
      <BackHeader
        title="All Workouts"
        subtitle={`${weekTotal.sessions} sessions · ${formatDuration(weekTotal.minutes)}`}
      />

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search workouts"
          className="h-11 rounded-2xl bg-card pl-9"
        />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Schedule</CardTitle>
          <Badge variant="secondary" className="font-mono">
            {filtered.length}
          </Badge>
        </CardHeader>
        <CardContent className="p-2 pt-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              No workouts match your search.
            </p>
          ) : (
            filtered.map((session, index) => (
              <div key={session.id}>
                <SessionRow
                  session={session}
                  to={`/workouts/${session.id}`}
                  meta={`${session.kind} · ${formatDuration(session.minutes)}`}
                />
                {index < filtered.length - 1 ? <Separator className="mx-3 my-1" /> : null}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Button asChild className="mt-1 h-12 w-full rounded-2xl text-base">
        <Link to="/workouts/new">Add workout</Link>
      </Button>
    </div>
  );
}
