import * as React from "react";
import { Outlet, useLocation, Link } from "react-router-dom";
import { LayoutGrid, Settings } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { Sheet, SheetTrigger, SheetContent } from "@/shared/ui/sheet";
import { useTheme } from "@/providers/ThemeProvider";

type NavItem = {
  label: string;
  to: string;
  icon: React.ReactNode;
};

const NAV: NavItem[] = [
  { label: "Notes", to: "/notes", icon: <LayoutGrid className="h-4 w-4" /> },
  {
    label: "Settings",
    to: "/settings",
    icon: <Settings className="h-4 w-4" />,
  },
];

function NavLinks({
  compact,
  activePath,
}: {
  compact: boolean;
  activePath: string;
}) {
  return (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active = activePath === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={[
              "group flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors",
              "bg-card/20 hover:bg-card/30",
              "hover:border-border/90",
              active
                ? "border-border bg-card/40 text-foreground"
                : "border-transparent text-muted-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              compact ? "justify-center px-2" : "",
            ].join(" ")}
          >
            {item.icon}
            {!compact ? (
              <span className="font-medium">{item.label}</span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppLayout() {
  const location = useLocation();
  const activePath = location.pathname === "/" ? "/notes" : location.pathname;

  const theme = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TooltipProvider>
        {/* Mobile sheet */}
        <div className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/55">
          <header className="flex h-14 items-center justify-between gap-3 px-2 sm:px-6">
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden">
                    <span className="text-base">☰</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-3">
                  <div className="mb-4">
                    <div className="text-sm font-semibold">NoteKit</div>
                    <div className="text-xs text-muted-foreground">
                      Local-first MVP
                    </div>
                  </div>
                  <NavLinks compact={false} activePath={activePath} />
                </SheetContent>
              </Sheet>

              <div className="hidden sm:block">
                <div className="text-sm font-semibold">NoteKit</div>
                <div className="text-xs text-muted-foreground">
                  Notes & folders
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={theme.toggleTheme}
                aria-label="Toggle dark mode"
              >
                <span aria-hidden>{theme.theme === "dark" ? "🌙" : "☀️"}</span>
              </Button>
            </div>
          </header>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block border-r border-border/60 bg-card/20">
            <div className="flex h-[calc(100vh-3.5rem)] flex-col gap-3 px-4 py-4">
              <div className="pb-2">
                <div className="text-sm font-semibold">NoteKit</div>
                <div className="text-xs text-muted-foreground">
                  Minimal foundation
                </div>
              </div>

              <NavLinks compact={false} activePath={activePath} />

              <div className="mt-auto pt-4 text-xs text-muted-foreground">
                Tip: use dark mode toggle in header.
              </div>
            </div>
          </aside>

          {/* Content */}
          <main className="flex min-w-0 flex-1 py-6 px-2 sm:px-6">
            <div className="w-full min-w-0">
              <Outlet />
            </div>
          </main>
        </div>
      </TooltipProvider>
    </div>
  );
}
