import * as React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { NotesEmptyState } from "@/features/notes/components/NotesEmptyState";
import { NotesList } from "@/features/notes/components/NotesList";
import { NoteEditorDialog } from "@/features/notes/components/NoteEditorDialog";
import { useNotesStore } from "@/stores/notesStore";

export function NotesPage() {
  const notes = useNotesStore((s) => s.notes);
  const createNote = useNotesStore((s) => s.createNote);
  const updateNote = useNotesStore((s) => s.updateNote);
  const togglePin = useNotesStore((s) => s.togglePin);
  const toggleFavorite = useNotesStore((s) => s.toggleFavorite);
  const deleteNote = useNotesStore((s) => s.deleteNote);

  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ noteId?: string }>();

  const noteId = params.noteId ?? null;

  const isCreateRoute = location.pathname === "/notes/new";
  const isEditRoute = noteId != null;

  const editorOpen = isCreateRoute || isEditRoute;
  const editorMode: "create" | "edit" = isCreateRoute ? "create" : "edit";

  const editingNote = React.useMemo(() => {
    if (!noteId) return undefined;
    return notes.find((n) => n.id === noteId);
  }, [noteId, notes]);

  const closeEditor = React.useCallback(() => {
    navigate("/notes", { replace: true });
  }, [navigate]);

  const [query, setQuery] = React.useState<string>("");
  const [pinnedOnly, setPinnedOnly] = React.useState<boolean>(false);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleNotes = React.useMemo(() => {
    let next = notes;

    if (pinnedOnly) {
      next = next.filter((n) => n.pinned);
    }

    if (normalizedQuery.length > 0) {
      next = next.filter((n) => {
        const haystack = `${n.title}\n${n.content}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    return next;
  }, [normalizedQuery, notes, pinnedOnly]);

  return (
    <section className="space-y-4 lg:space-y-5">
      <header>
        <h1 className="text-lg font-semibold sm:text-xl">Notes</h1>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Local-first notes foundation.
        </p>
      </header>

      <div className="rounded-xl border border-border/60 bg-card/25 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <div className="text-sm font-medium">Search notes</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Filter by title/content (client-only).
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
            <div className="w-full sm:max-w-md">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notes…"
              />
            </div>

            <Button
              type="button"
              variant={pinnedOnly ? "default" : "outline"}
              onClick={() => setPinnedOnly((v) => !v)}
              className="whitespace-nowrap"
            >
              {pinnedOnly ? "Pinned" : "All"}
            </Button>

            <Button
              type="button"
              onClick={() => navigate("/notes/new")}
              className="whitespace-nowrap"
            >
              + Create
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border/60 bg-card/25 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium">
              {pinnedOnly ? "Pinned notes" : "All notes"}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {visibleNotes.length}{" "}
              {visibleNotes.length === 1 ? "note" : "notes"}
            </div>
          </div>
        </div>

        <div className="mt-4">
          {notes.length === 0 ? (
            <NotesEmptyState />
          ) : visibleNotes.length === 0 ? (
            <NotesEmptyState />
          ) : (
            <NotesList
              notes={visibleNotes}
              onTogglePin={togglePin}
              onToggleFavorite={toggleFavorite}
              onEdit={(id) => navigate(`/notes/${id}`)}
              onDelete={(id) => {
                deleteNote(id);
                if (noteId === id) closeEditor();
              }}
            />
          )}
        </div>
      </div>

      <NoteEditorDialog
        open={editorOpen}
        onOpenChange={(next) => {
          if (!next) closeEditor();
        }}
        mode={editorMode}
        note={editingNote}
        onCreate={(input) => createNote(input)}
        onUpdate={(id, input) => {
          updateNote(id, input);
        }}
      />
    </section>
  );
}
