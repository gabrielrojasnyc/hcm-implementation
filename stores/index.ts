import { create } from 'zustand';
import { createUISlice } from './slices/ui-slice';
import { createAgentSlice } from './slices/agent-slice';
import { createHRFoundationSlice } from './slices/hr-foundation-slice';
import { createHRStructuresSlice } from './slices/hr-structures-slice';
import { createJobCatalogSlice } from './slices/job-catalog-slice';
import { createPositionManagementSlice } from './slices/position-management-slice';
import { createWagWasSlice } from './slices/wag-was-slice';
import { ImplementationState, ImplementationPhase, PhaseStatus } from './types';
import {
  seedJobFamilies,
  seedJobProfiles,
  seedOrgUnits,
  seedLegalEntities,
  seedCostCenters,
  seedOfficeLocations,
  seedEnterpriseStructures,
  seedJobLevelBands,
  seedJobGrades,
  seedAssociateClassifications,
  seedAgentMessages,
} from '@/lib/seed-data';

const initialPhaseStatus: Record<ImplementationPhase, PhaseStatus> = {
  discovery: 'not-started',
  'hr-foundation': 'not-started',
  workflows: 'not-started',
  compliance: 'not-started',
};

export const useImplementationStore = create<ImplementationState>()((...a) => ({
  // UI Slice
  ...createUISlice(...a),

  // Agent Slice
  ...createAgentSlice(...a),

  // HR Foundation Slice (existing)
  ...createHRFoundationSlice(...a),

  // HR Structures Slice (new)
  ...createHRStructuresSlice(...a),

  // Job Catalog Slice (new)
  ...createJobCatalogSlice(...a),

  // Position Management Slice (new)
  ...createPositionManagementSlice(...a),

  // WAG-WAS Slice (new)
  ...createWagWasSlice(...a),

  // Core state
  currentPhase: 'hr-foundation',
  phaseStatus: initialPhaseStatus,
  implementationId: null,

  // Core actions
  setCurrentPhase: (phase) => a[0]({ currentPhase: phase }),

  updatePhaseStatus: (phase, status) =>
    a[0]((state) => ({
      phaseStatus: { ...state.phaseStatus, [phase]: status },
    })),

  initializeImplementation: (id) =>
    a[0]({
      implementationId: id,
      phaseStatus: { ...initialPhaseStatus, discovery: 'in-progress' },
    }),

  resetStore: () =>
    a[0]({
      currentPhase: 'discovery',
      phaseStatus: initialPhaseStatus,
      implementationId: null,
      messages: [],
      pendingActions: [],
      // HR Foundation
      jobFamilies: [],
      jobProfiles: [],
      orgUnits: [],
      selectedJobId: null,
      selectedOrgUnitId: null,
      // HR Structures
      legalEntities: [],
      costCenters: [],
      officeLocations: [],
      enterpriseStructures: [],
      enterpriseUnits: [],
      // Job Catalog
      jobTemplates: [],
      jobLevelBands: [],
      jobMappingTemplates: [],
      jobGrades: [],
      stepProgressions: [],
      compEligibilityGroups: [],
      // Position Management
      positions: [],
      // WAG-WAS
      associateClassifications: [],
      workRelationshipTypes: [],
    }),
}));

// Load seed data function - call this to populate demo data
export const loadSeedData = () => {
  const store = useImplementationStore.getState();

  // Only load if store is empty (not already initialized)
  if (store.jobFamilies.length > 0 || store.orgUnits.length > 0) {
    return; // Already has data
  }

  useImplementationStore.setState({
    // Implementation info
    implementationId: 'demo-impl-001',
    currentPhase: 'hr-foundation',
    phaseStatus: {
      discovery: 'completed',
      'hr-foundation': 'in-progress',
      workflows: 'not-started',
      compliance: 'not-started',
    },
    // HR Foundation
    jobFamilies: seedJobFamilies,
    jobProfiles: seedJobProfiles,
    orgUnits: seedOrgUnits,
    // HR Structures
    legalEntities: seedLegalEntities,
    costCenters: seedCostCenters,
    officeLocations: seedOfficeLocations,
    enterpriseStructures: seedEnterpriseStructures,
    // Job Catalog
    jobLevelBands: seedJobLevelBands,
    jobGrades: seedJobGrades,
    // WAG-WAS
    associateClassifications: seedAssociateClassifications,
    // Agent messages
    messages: seedAgentMessages,
  });
};

// Export types
export * from './types';
