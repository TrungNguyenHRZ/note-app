import { create } from "zustand";

export type SettingsStoreState = {
  // Placeholder setting state
  showSidebar: boolean;

  // Placeholder actions
  setShowSidebar: (value: boolean) => void;
};

export const useSettingsStore = create<SettingsStoreState>((set) => ({
  showSidebar: true,
  setShowSidebar: (value) => set({ showSidebar: value }),
}));
