import { create } from "zustand";

type sideDrawerStore = {
  drawer: boolean;
  drawerOpen: () => void;
  drawerClose: () => void;
};

export const useSideDrawerStore = create<sideDrawerStore>((set) => ({
  drawer: false,
  drawerOpen: () => set({ drawer: true }),
  drawerClose: () => set({ drawer: false }),
}));
