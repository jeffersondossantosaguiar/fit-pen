import { Bell, ChevronRight, Info, type LucideIcon, Palette, Ruler, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const SETTING_ICONS: Record<string, LucideIcon> = {
  account: UserRound,
  notifications: Bell,
  appearance: Palette,
  units: Ruler,
  about: Info,
};

export function ProfilePage() {
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="flex flex-col gap-5 p-5 pb-8">
      <PageHeader title="Profile" />

      <Card>
        <CardContent className="flex flex-col items-center gap-3 pt-6">
          <Avatar className="size-20 bg-secondary text-card-foreground">
            <AvatarImage src="" alt="" />
            <AvatarFallback className="text-2xl font-semibold">
              {profile.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            <p className="text-xl font-semibold">{profile.name}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Member since {profile.memberSince}
            </p>
          </div>
          <Button variant="secondary" className="mt-1" disabled>
            Edit profile
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="grid grid-cols-3 divide-x divide-border py-4">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center">
              <p className="font-mono text-lg font-semibold tabular-nums">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Settings</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col">
          {profile.settings.map((item, index) => {
            const Icon = SETTING_ICONS[item.icon];
            const isNotifications = item.icon === "notifications";
            return (
              <div key={item.icon}>
                <div className="flex w-full items-center gap-3 py-1">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                    <Icon className="size-4.5" strokeWidth={2} />
                  </div>
                  <Button
                    variant="ghost"
                    className={cn(
                      "flex-1 justify-between gap-2 px-1",
                      isNotifications && "cursor-default",
                    )}
                    onClick={() => {
                      if (!isNotifications) toast(`${item.label} — coming soon`);
                    }}
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    {isNotifications ? (
                      <Switch checked={notifications} onCheckedChange={setNotifications} />
                    ) : (
                      <ChevronRight className="size-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
                {index < profile.settings.length - 1 ? <Separator className="my-1" /> : null}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <p className="text-center font-mono text-[11px] text-muted-foreground">{profile.version}</p>
    </div>
  );
}
