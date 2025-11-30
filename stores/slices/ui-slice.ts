import { StateCreator } from 'zustand';
import { ImplementationState, UISlice } from '../types';

export const createUISlice: StateCreator<ImplementationState, [], [], UISlice> = (set) => ({
  sidebarCollapsed: false,
  agentSidebarOpen: true,
  commandPaletteOpen: false,
  activeModal: null,

  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  setSidebarCollapsed: (collapsed) =>
    set({ sidebarCollapsed: collapsed }),

  toggleAgentSidebar: () =>
    set((state) => ({ agentSidebarOpen: !state.agentSidebarOpen })),

  setAgentSidebarOpen: (open) =>
    set({ agentSidebarOpen: open }),

  toggleCommandPalette: () =>
    set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),

  setCommandPaletteOpen: (open) =>
    set({ commandPaletteOpen: open }),

  openModal: (modalId) =>
    set({ activeModal: modalId }),

  closeModal: () =>
    set({ activeModal: null }),
});
