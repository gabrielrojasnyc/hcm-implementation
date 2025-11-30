import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import { ImplementationState, HRFoundationSlice, JobFamily, JobProfile, OrgUnit, JobLevel } from '../types';
import { seedJobFamilies, seedJobProfiles, seedOrgUnits, seedJobLevels } from '@/lib/seed-data';

export const createHRFoundationSlice: StateCreator<
  ImplementationState,
  [],
  [],
  HRFoundationSlice
> = (set, get) => ({
  // Initial state - populated with seed data for demo
  jobFamilies: seedJobFamilies,
  jobProfiles: seedJobProfiles,
  jobLevels: seedJobLevels,
  selectedJobId: null,
  orgUnits: seedOrgUnits,
  selectedOrgUnitId: null,

  // Job Family actions
  addJobFamily: (family) => {
    const id = nanoid();
    set((state) => ({
      jobFamilies: [...state.jobFamilies, { ...family, id } as JobFamily],
    }));
    return id;
  },

  updateJobFamily: (id, updates) =>
    set((state) => ({
      jobFamilies: state.jobFamilies.map((family) =>
        family.id === id ? { ...family, ...updates } : family
      ),
    })),

  deleteJobFamily: (id) =>
    set((state) => ({
      jobFamilies: state.jobFamilies.filter((family) => family.id !== id),
      jobProfiles: state.jobProfiles.filter((profile) => profile.familyId !== id),
    })),

  // Job Profile actions
  addJobProfile: (profile) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      jobProfiles: [
        ...state.jobProfiles,
        {
          ...profile,
          id,
          createdAt: now,
          updatedAt: now,
        } as JobProfile,
      ],
    }));
    return id;
  },

  updateJobProfile: (id, updates) =>
    set((state) => ({
      jobProfiles: state.jobProfiles.map((profile) =>
        profile.id === id
          ? { ...profile, ...updates, updatedAt: new Date() }
          : profile
      ),
    })),

  deleteJobProfile: (id) =>
    set((state) => ({
      jobProfiles: state.jobProfiles.filter((profile) => profile.id !== id),
      selectedJobId: state.selectedJobId === id ? null : state.selectedJobId,
    })),

  setSelectedJob: (id) =>
    set({ selectedJobId: id }),

  bulkAddJobProfiles: (profiles) => {
    const now = new Date();
    const newProfiles = profiles.map((profile) => ({
      ...profile,
      id: nanoid(),
      createdAt: now,
      updatedAt: now,
    })) as JobProfile[];

    set((state) => ({
      jobProfiles: [...state.jobProfiles, ...newProfiles],
    }));
  },

  // Org Unit actions
  addOrgUnit: (unit) => {
    const id = nanoid();
    set((state) => ({
      orgUnits: [...state.orgUnits, { ...unit, id } as OrgUnit],
    }));
    return id;
  },

  updateOrgUnit: (id, updates) =>
    set((state) => ({
      orgUnits: state.orgUnits.map((unit) =>
        unit.id === id ? { ...unit, ...updates } : unit
      ),
    })),

  deleteOrgUnit: (id) =>
    set((state) => ({
      orgUnits: state.orgUnits.filter((unit) => unit.id !== id),
      selectedOrgUnitId: state.selectedOrgUnitId === id ? null : state.selectedOrgUnitId,
    })),

  setSelectedOrgUnit: (id) =>
    set({ selectedOrgUnitId: id }),
});
