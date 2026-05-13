import { Button } from "@/shared/ui/button";

export function SettingsPage() {
  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Placeholder settings page.
        </p>
      </header>

      <div className="rounded-xl border bg-card/30 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-medium">Appearance</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Dark mode toggle is available in the topbar.
            </div>
          </div>
          <Button variant="outline" size="sm">
            Placeholder action
          </Button>
        </div>
      </div>
    </section>
  );
}
