import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDuration, type Session } from "@/lib/data";
import { cn } from "@/lib/utils";
import { TypeBubble } from "./TypeBubble";

export function SessionRow({
  session,
  to,
  meta,
  indented,
  onClick,
}: {
  session: Session;
  to?: string;
  meta?: string;
  indented?: boolean;
  onClick?: () => void;
}) {
  const content = (
    <>
      <TypeBubble kind={session.kind} className={cn(indented && "size-9")} />
      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium">{session.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {meta ?? `${session.day} · ${session.kind} · ${formatDuration(session.minutes)}`}
        </p>
      </div>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </>
  );

  const className =
    "flex w-full items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted/60";

  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}
