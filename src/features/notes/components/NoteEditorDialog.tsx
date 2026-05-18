import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import type { Note } from "@/types/notes";
import { Input } from "@/shared/ui/input";

export function NoteEditorDialog({
  open,
  onOpenChange,
  mode,
  note,
  onCreate,
  onUpdate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  note?: Note;
  onCreate: (input: { title: string; content: string }) => void;
  onUpdate: (id: Note["id"], input: { title: string; content: string }) => void;
}) {
  const [title, setTitle] = React.useState<string>("");
  const [content, setContent] = React.useState<string>("");

  const debounceRef = React.useRef<number | null>(null);

  const resetDraft = React.useCallback(() => {
    setTitle(note?.title ?? "");
    setContent(note?.content ?? "");
  }, [mode, note?.content, note?.id, note?.title]);

  React.useEffect(() => {
    if (!open) return;
    resetDraft();
  }, [open, resetDraft]);

  React.useEffect(() => {
    if (!open) return;
    if (mode !== "edit") return;
    if (!note?.id) return;

    const run = () => {
      onUpdate(note.id, { title, content });
    };

    if (debounceRef.current != null) window.clearTimeout(debounceRef.current);

    debounceRef.current = window.setTimeout(run, 500);

    return () => {
      if (debounceRef.current != null) window.clearTimeout(debounceRef.current);
    };
  }, [title, content, mode, note?.id, onUpdate, open]);

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleCreate = () => {
    onCreate({ title, content });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "New note" : "Edit note"}
          </DialogTitle>
          <DialogDescription>
            {mode === "edit"
              ? "Autosave is enabled. Type to update your note."
              : "Create your note when you’re ready. Draft is not persisted."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-3">
          <div className="space-y-2">
            <div className="text-sm font-medium">Title</div>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled"
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">Content</div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note..."
              className="min-h-[240px] w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-sm leading-relaxed outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>

            {mode === "create" ? (
              <Button type="button" onClick={handleCreate}>
                Create
              </Button>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
