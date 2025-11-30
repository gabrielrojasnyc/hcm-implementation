import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import {
  ImplementationState,
  WagWasSlice,
  AssociateClassification,
  WorkRelationshipType,
} from '../types';
import { seedAssociateClassifications } from '@/lib/seed-data';

export const createWagWasSlice: StateCreator<
  ImplementationState,
  [],
  [],
  WagWasSlice
> = (set) => ({
  // Initial state - populated with seed data for demo
  associateClassifications: seedAssociateClassifications,
  workRelationshipTypes: [],

  // Associate Classifications
  setAssociateClassifications: (classifications) =>
    set({ associateClassifications: classifications }),

  addAssociateClassification: (classification) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      associateClassifications: [
        ...state.associateClassifications,
        { ...classification, id, createdAt: now, updatedAt: now } as AssociateClassification,
      ],
    }));
    return id;
  },

  updateAssociateClassification: (id, updates) =>
    set((state) => ({
      associateClassifications: state.associateClassifications.map((classification) =>
        classification.id === id
          ? { ...classification, ...updates, updatedAt: new Date() }
          : classification
      ),
    })),

  deleteAssociateClassifications: (ids) =>
    set((state) => ({
      associateClassifications: state.associateClassifications.filter(
        (c) => !ids.includes(c.id)
      ),
    })),

  // Work Relationship Types
  setWorkRelationshipTypes: (types) => set({ workRelationshipTypes: types }),

  addWorkRelationshipType: (type) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      workRelationshipTypes: [
        ...state.workRelationshipTypes,
        { ...type, id, createdAt: now, updatedAt: now } as WorkRelationshipType,
      ],
    }));
    return id;
  },

  updateWorkRelationshipType: (id, updates) =>
    set((state) => ({
      workRelationshipTypes: state.workRelationshipTypes.map((type) =>
        type.id === id ? { ...type, ...updates, updatedAt: new Date() } : type
      ),
    })),

  deleteWorkRelationshipTypes: (ids) =>
    set((state) => ({
      workRelationshipTypes: state.workRelationshipTypes.filter((t) => !ids.includes(t.id)),
    })),
});
