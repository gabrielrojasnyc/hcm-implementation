import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import {
  ImplementationState,
  JobCatalogSlice,
  JobTemplate,
  JobLevelBand,
  JobMappingTemplate,
  JobGrade,
  StepProgression,
  CompEligibilityGroup,
} from '../types';
import { seedJobLevelBands, seedJobGrades } from '@/lib/seed-data';

export const createJobCatalogSlice: StateCreator<
  ImplementationState,
  [],
  [],
  JobCatalogSlice
> = (set) => ({
  // Initial state - populated with seed data for demo
  jobTemplates: [],
  jobLevelBands: seedJobLevelBands,
  jobMappingTemplates: [],
  jobGrades: seedJobGrades,
  stepProgressions: [],
  compEligibilityGroups: [],

  // Job Templates
  setJobTemplates: (templates) => set({ jobTemplates: templates }),

  addJobTemplate: (template) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      jobTemplates: [
        ...state.jobTemplates,
        { ...template, id, createdAt: now, updatedAt: now } as JobTemplate,
      ],
    }));
    return id;
  },

  updateJobTemplate: (id, updates) =>
    set((state) => ({
      jobTemplates: state.jobTemplates.map((template) =>
        template.id === id ? { ...template, ...updates, updatedAt: new Date() } : template
      ),
    })),

  deleteJobTemplates: (ids) =>
    set((state) => ({
      jobTemplates: state.jobTemplates.filter((t) => !ids.includes(t.id)),
    })),

  // Job Level Bands
  setJobLevelBands: (bands) => set({ jobLevelBands: bands }),

  addJobLevelBand: (band) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      jobLevelBands: [
        ...state.jobLevelBands,
        { ...band, id, createdAt: now, updatedAt: now } as JobLevelBand,
      ],
    }));
    return id;
  },

  updateJobLevelBand: (id, updates) =>
    set((state) => ({
      jobLevelBands: state.jobLevelBands.map((band) =>
        band.id === id ? { ...band, ...updates, updatedAt: new Date() } : band
      ),
    })),

  deleteJobLevelBands: (ids) =>
    set((state) => ({
      jobLevelBands: state.jobLevelBands.filter((b) => !ids.includes(b.id)),
    })),

  // Job Mapping Templates
  setJobMappingTemplates: (mappings) => set({ jobMappingTemplates: mappings }),

  addJobMappingTemplate: (mapping) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      jobMappingTemplates: [
        ...state.jobMappingTemplates,
        { ...mapping, id, createdAt: now, updatedAt: now } as JobMappingTemplate,
      ],
    }));
    return id;
  },

  updateJobMappingTemplate: (id, updates) =>
    set((state) => ({
      jobMappingTemplates: state.jobMappingTemplates.map((mapping) =>
        mapping.id === id ? { ...mapping, ...updates, updatedAt: new Date() } : mapping
      ),
    })),

  deleteJobMappingTemplates: (ids) =>
    set((state) => ({
      jobMappingTemplates: state.jobMappingTemplates.filter((m) => !ids.includes(m.id)),
    })),

  // Job Grades
  setJobGrades: (grades) => set({ jobGrades: grades }),

  addJobGrade: (grade) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      jobGrades: [
        ...state.jobGrades,
        { ...grade, id, createdAt: now, updatedAt: now } as JobGrade,
      ],
    }));
    return id;
  },

  updateJobGrade: (id, updates) =>
    set((state) => ({
      jobGrades: state.jobGrades.map((grade) =>
        grade.id === id ? { ...grade, ...updates, updatedAt: new Date() } : grade
      ),
    })),

  deleteJobGrades: (ids) =>
    set((state) => ({
      jobGrades: state.jobGrades.filter((g) => !ids.includes(g.id)),
    })),

  // Step Progressions
  setStepProgressions: (progressions) => set({ stepProgressions: progressions }),

  addStepProgression: (progression) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      stepProgressions: [
        ...state.stepProgressions,
        { ...progression, id, createdAt: now, updatedAt: now } as StepProgression,
      ],
    }));
    return id;
  },

  updateStepProgression: (id, updates) =>
    set((state) => ({
      stepProgressions: state.stepProgressions.map((progression) =>
        progression.id === id ? { ...progression, ...updates, updatedAt: new Date() } : progression
      ),
    })),

  deleteStepProgressions: (ids) =>
    set((state) => ({
      stepProgressions: state.stepProgressions.filter((p) => !ids.includes(p.id)),
    })),

  // Comp Eligibility Groups
  setCompEligibilityGroups: (groups) => set({ compEligibilityGroups: groups }),

  addCompEligibilityGroup: (group) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      compEligibilityGroups: [
        ...state.compEligibilityGroups,
        { ...group, id, createdAt: now, updatedAt: now } as CompEligibilityGroup,
      ],
    }));
    return id;
  },

  updateCompEligibilityGroup: (id, updates) =>
    set((state) => ({
      compEligibilityGroups: state.compEligibilityGroups.map((group) =>
        group.id === id ? { ...group, ...updates, updatedAt: new Date() } : group
      ),
    })),

  deleteCompEligibilityGroups: (ids) =>
    set((state) => ({
      compEligibilityGroups: state.compEligibilityGroups.filter((g) => !ids.includes(g.id)),
    })),
});
