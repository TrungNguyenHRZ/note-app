import { create } from "zustand";
import type { Note, NoteId } from "@/types/notes";
import {
  readJsonFromLocalStorage,
  writeJsonToLocalStorage,
} from "@/shared/lib/localStorage";

const STORAGE_KEY = "notes";

export type NotesStoreState = {
  notes: Note[];

  createNote: (input: { title: string; content: string }) => Note;

  updateNote: (id: NoteId, input: { title: string; content: string }) => void;

  deleteNote: (id: NoteId) => void;

  togglePin: (id: NoteId) => void;

  toggleFavorite: (id: NoteId) => void;

  // internal-only (used by actions)
  setNotes: (next: Note[]) => void;
};

function now() {
  return Date.now();
}

function createId(): NoteId {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${now()}-${Math.random().toString(16).slice(2)}`;
}

function sanitizeNotes(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];

  const result: Note[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;

    const id = record.id;
    const title = record.title;
    const content = record.content;
    const createdAt = record.createdAt;
    const updatedAt = record.updatedAt;
    const pinned = record.pinned;
    const favorite = record.favorite;

    if (typeof id !== "string") continue;
    if (typeof title !== "string") continue;
    if (typeof content !== "string") continue;
    if (typeof createdAt !== "number") continue;
    if (typeof updatedAt !== "number") continue;
    if (typeof pinned !== "boolean") continue;
    if (typeof favorite !== "boolean") continue;

    result.push({
      id,
      title,
      content,
      createdAt,
      updatedAt,
      pinned,
      favorite,
    });
  }

  return result;
}

const initialNotes = (() => {
  const stored = readJsonFromLocalStorage<unknown>(STORAGE_KEY);
  return sanitizeNotes(stored);
})();

export const useNotesStore = create<NotesStoreState>((set) => ({
  notes: initialNotes,

  setNotes: (next) => {
    set({ notes: next });
    writeJsonToLocalStorage(STORAGE_KEY, next);
  },

  createNote: (input) => {
    const t = now();
    const nextNote: Note = {
      id: createId(),
      title: input.title.trim(),
      content: input.content,
      createdAt: t,
      updatedAt: t,
      pinned: false,
      favorite: false,
    };

    set((state) => {
      const next = [nextNote, ...state.notes];
      writeJsonToLocalStorage(STORAGE_KEY, next);
      return { notes: next };
    });

    return nextNote;
  },

  updateNote: (id, input) => {
    set((state) => {
      const next = state.notes.map((n) => {
        if (n.id !== id) return n;
        return {
          ...n,
          title: input.title.trim(),
          content: input.content,
          updatedAt: now(),
        };
      });

      writeJsonToLocalStorage(STORAGE_KEY, next);
      return { notes: next };
    });
  },

  deleteNote: (id) => {
    set((state) => {
      const next = state.notes.filter((n) => n.id !== id);
      writeJsonToLocalStorage(STORAGE_KEY, next);
      return { notes: next };
    });
  },

  togglePin: (id) => {
    set((state) => {
      const next = state.notes.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned, updatedAt: now() } : n,
      );
      writeJsonToLocalStorage(STORAGE_KEY, next);
      return { notes: next };
    });
  },

  toggleFavorite: (id) => {
    set((state) => {
      const next = state.notes.map((n) =>
        n.id === id ? { ...n, favorite: !n.favorite, updatedAt: now() } : n,
      );
      writeJsonToLocalStorage(STORAGE_KEY, next);
      return { notes: next };
    });
  },
}));
