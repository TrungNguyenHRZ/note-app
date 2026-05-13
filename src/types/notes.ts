export type NoteId = string;

export interface Note {
  id: NoteId;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  pinned: boolean;
  favorite: boolean;
}
