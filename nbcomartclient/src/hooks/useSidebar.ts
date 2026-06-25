'use client';

import { create } from 'zustand';

interface SidebarState {
  open: boolean;
  toggle: () => void;
  openSidebar: () => void;
  close: () => void;
}

export const useSidebar = create<SidebarState>((set) => ({
  open: false,

  toggle: () =>
    set((state) => ({
      open: !state.open,
    })),

  openSidebar: () =>
    set(() => ({
      open: true,
    })),

  close: () =>
    set(() => ({
      open: false,
    })),
}));