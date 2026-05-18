import type { Note } from "@/types/notes";
import { NoteCard } from "@/features/notes/components/NoteCard";

export function NotesList({
  notes,
  onTogglePin,
  onToggleFavorite,
  onEdit,
  onDelete,
}: {
  notes: Note[];
  onTogglePin: (id: Note["id"]) => void;
  onToggleFavorite: (id: Note["id"]) => void;
  onEdit: (id: Note["id"]) => void;
  onDelete: (id: Note["id"]) => void;
}) {
  return (
    <div
      className="grid gap-3 sm:gap-4 lg:gap-5"
      style={{
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
      }}
    >
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onTogglePin={onTogglePin}
          onToggleFavorite={onToggleFavorite}
          onClick={() => onEdit(note.id)}
          onDelete={() => onDelete(note.id)}
        />
      ))}
    </div>
  );
}
