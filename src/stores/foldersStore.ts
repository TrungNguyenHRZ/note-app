import { create } from "zustand";

export type FoldersStoreState = {
  folderCount: number;
  setFolderCount: (count: number) => void;
};

export const useFoldersStore = create<FoldersStoreState>((set) => ({
  folderCount: 0,
  setFolderCount: (count) => set({ folderCount: count }),
}));
