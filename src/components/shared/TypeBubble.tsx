import type { Kind } from "@/lib/data";
import { kindMeta } from "@/lib/kindMeta";
import { cn } from "@/lib/utils";

export function TypeBubble({ kind, className }: { kind: Kind; className?: string }) {
  const { icon: Icon, bubble } = kindMeta[kind];
  return (
    <div
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-xl",
        bubble,
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={2} />
    </div>
  );
}
