import { Sparkles } from "lucide-react";

export function NotesEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/60 bg-card/25 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-card/35">
        <Sparkles className="h-5 w-5 text-muted-foreground" />
      </div>

      <div>
        <h2 className="text-sm font-semibold">No notes yet</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Create your first note to start organizing your ideas.
        </p>
      </div>
    </div>
  );
}
