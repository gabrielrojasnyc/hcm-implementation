import { StateCreator } from 'zustand';
import { nanoid } from 'nanoid';
import {
  ImplementationState,
  HRStructuresSlice,
  LegalEntity,
  CostCenter,
  OfficeLocation,
  EnterpriseStructure,
  EnterpriseUnit,
} from '../types';
import {
  seedLegalEntities,
  seedCostCenters,
  seedOfficeLocations,
  seedEnterpriseStructures,
} from '@/lib/seed-data';

export const createHRStructuresSlice: StateCreator<
  ImplementationState,
  [],
  [],
  HRStructuresSlice
> = (set) => ({
  // Initial state - populated with seed data for demo
  legalEntities: seedLegalEntities,
  costCenters: seedCostCenters,
  officeLocations: seedOfficeLocations,
  enterpriseStructures: seedEnterpriseStructures,
  enterpriseUnits: [],

  // Legal Entities
  setLegalEntities: (entities) => set({ legalEntities: entities }),

  addLegalEntity: (entity) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      legalEntities: [
        ...state.legalEntities,
        { ...entity, id, createdAt: now, updatedAt: now } as LegalEntity,
      ],
    }));
    return id;
  },

  updateLegalEntity: (id, updates) =>
    set((state) => ({
      legalEntities: state.legalEntities.map((entity) =>
        entity.id === id ? { ...entity, ...updates, updatedAt: new Date() } : entity
      ),
    })),

  deleteLegalEntities: (ids) =>
    set((state) => ({
      legalEntities: state.legalEntities.filter((e) => !ids.includes(e.id)),
    })),

  // Cost Centers
  setCostCenters: (centers) => set({ costCenters: centers }),

  addCostCenter: (center) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      costCenters: [
        ...state.costCenters,
        { ...center, id, createdAt: now, updatedAt: now } as CostCenter,
      ],
    }));
    return id;
  },

  updateCostCenter: (id, updates) =>
    set((state) => ({
      costCenters: state.costCenters.map((center) =>
        center.id === id ? { ...center, ...updates, updatedAt: new Date() } : center
      ),
    })),

  deleteCostCenters: (ids) =>
    set((state) => ({
      costCenters: state.costCenters.filter((c) => !ids.includes(c.id)),
    })),

  // Office Locations
  setOfficeLocations: (locations) => set({ officeLocations: locations }),

  addOfficeLocation: (location) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      officeLocations: [
        ...state.officeLocations,
        { ...location, id, createdAt: now, updatedAt: now } as OfficeLocation,
      ],
    }));
    return id;
  },

  updateOfficeLocation: (id, updates) =>
    set((state) => ({
      officeLocations: state.officeLocations.map((location) =>
        location.id === id ? { ...location, ...updates, updatedAt: new Date() } : location
      ),
    })),

  deleteOfficeLocations: (ids) =>
    set((state) => ({
      officeLocations: state.officeLocations.filter((l) => !ids.includes(l.id)),
    })),

  // Enterprise Structures
  setEnterpriseStructures: (structures) => set({ enterpriseStructures: structures }),

  addEnterpriseStructure: (structure) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      enterpriseStructures: [
        ...state.enterpriseStructures,
        { ...structure, id, createdAt: now, updatedAt: now } as EnterpriseStructure,
      ],
    }));
    return id;
  },

  updateEnterpriseStructure: (id, updates) =>
    set((state) => ({
      enterpriseStructures: state.enterpriseStructures.map((structure) =>
        structure.id === id ? { ...structure, ...updates, updatedAt: new Date() } : structure
      ),
    })),

  deleteEnterpriseStructures: (ids) =>
    set((state) => ({
      enterpriseStructures: state.enterpriseStructures.filter((s) => !ids.includes(s.id)),
    })),

  // Enterprise Units
  setEnterpriseUnits: (units) => set({ enterpriseUnits: units }),

  addEnterpriseUnit: (unit) => {
    const id = nanoid();
    const now = new Date();
    set((state) => ({
      enterpriseUnits: [
        ...state.enterpriseUnits,
        { ...unit, id, createdAt: now, updatedAt: now } as EnterpriseUnit,
      ],
    }));
    return id;
  },

  updateEnterpriseUnit: (id, updates) =>
    set((state) => ({
      enterpriseUnits: state.enterpriseUnits.map((unit) =>
        unit.id === id ? { ...unit, ...updates, updatedAt: new Date() } : unit
      ),
    })),

  deleteEnterpriseUnits: (ids) =>
    set((state) => ({
      enterpriseUnits: state.enterpriseUnits.filter((u) => !ids.includes(u.id)),
    })),
});
