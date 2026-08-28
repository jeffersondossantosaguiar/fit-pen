import { Outlet, useLocation } from "react-router-dom";
import { TabBar } from "./TabBar";

const TAB_PATHS = ["/", "/activity", "/workouts", "/profile"];

export function MobileShell() {
  const { pathname } = useLocation();
  const showTabBar = TAB_PATHS.includes(pathname);

  return (
    <div className="flex min-h-dvh justify-center bg-[#1c1c1a]">
      <div className="relative flex h-dvh w-full max-w-[393px] flex-col overflow-hidden bg-background shadow-2xl ring-1 ring-border">
        <main className="no-scrollbar flex-1 overflow-y-auto">
          <Outlet />
        </main>
        {showTabBar ? <TabBar /> : null}
      </div>
    </div>
  );
}
