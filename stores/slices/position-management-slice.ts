import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import {
  ImplementationState,
  PositionManagementSlice,
  PositionManagementDecision,
} from '../types';

export const createPositionManagementSlice: StateCreator<
  ImplementationState,
  [],
  [],
  PositionManagementSlice
> = (set) => ({
  // Initial state
  positions: [],

  // Actions
  setPositions: (positions) => set({ positions }),

  addPosition: (position) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      positions: [
        ...state.positions,
        { ...position, id, createdAt: now, updatedAt: now } as PositionManagementDecision,
      ],
    }));
    return id;
  },

  updatePosition: (id, updates) =>
    set((state) => ({
      positions: state.positions.map((position) =>
        position.id === id ? { ...position, ...updates, updatedAt: new Date() } : position
      ),
    })),

  deletePositions: (ids) =>
    set((state) => ({
      positions: state.positions.filter((p) => !ids.includes(p.id)),
    })),
});
