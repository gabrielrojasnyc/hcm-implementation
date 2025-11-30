// ============================================
// ENUMS & CONSTANTS
// ============================================

export type ImplementationPhase =
  | 'discovery'
  | 'hr-foundation'
  | 'workflows'
  | 'compliance';

export type PhaseStatus = 'not-started' | 'in-progress' | 'completed' | 'blocked';

export type ValidationSeverity = 'error' | 'warning' | 'info';

export type AgentRole = 'user' | 'assistant' | 'system';

// ============================================
// PHASE A: DISCOVERY
// ============================================

export interface DiscoverySession {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  messages: AgentMessage[];
  extractedConfig: Partial<ImplementationConfig>;
  isComplete: boolean;
}

export interface ImplementationConfig {
  companyName: string;
  industry: string;
  employeeCount: number;
  locations: Location[];
  modules: HCMModule[];
  goLiveDate?: Date;
}

export interface Location {
  id: string;
  name: string;
  country: string;
  state?: string;
  timezone: string;
  isPrimary: boolean;
}

export interface HCMModule {
  id: string;
  name: string;
  enabled: boolean;
}

// ============================================
// PHASE B: HR FOUNDATION
// ============================================

export interface JobFamily {
  id: string;
  name: string;
  code: string;
  description: string;
  parentId: string | null;
  color?: string;
}

export interface JobLevel {
  id: string;
  name: string;
  code: string;
  rank: number;
}

export interface Competency {
  id: string;
  name: string;
  proficiencyLevel: 'basic' | 'intermediate' | 'advanced' | 'expert';
  isRequired: boolean;
}

export interface CompensationRange {
  currency: string;
  minSalary: number;
  midSalary: number;
  maxSalary: number;
  payGrade: string;
}

export interface JobProfile {
  id: string;
  title: string;
  code: string;
  familyId: string;
  level: JobLevel;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  competencies: Competency[];
  compensationRange: CompensationRange;
  flsaStatus: 'exempt' | 'non-exempt';
  status: 'draft' | 'review' | 'approved';
  createdAt: Date;
  updatedAt: Date;
  createdBy: 'ai' | 'user';
}

export interface OrgUnit {
  id: string;
  name: string;
  code: string;
  type: 'company' | 'division' | 'department' | 'team';
  parentId: string | null;
  managerId: string | null;
  headcount: number;
}

// ============================================
// PHASE C: WORKFLOWS & NOTIFICATIONS
// ============================================

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  triggerType: 'event' | 'schedule' | 'manual';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  channel: 'email' | 'sms' | 'push' | 'in-app';
  subject: string;
  body: string;
  isActive: boolean;
}

// ============================================
// PHASE D: COMPLIANCE
// ============================================

export interface ValidationIssue {
  id: string;
  entityType: 'job' | 'org' | 'workflow' | 'notification' | 'config';
  entityId: string;
  field: string;
  severity: ValidationSeverity;
  message: string;
  suggestion?: string;
  autoFixable: boolean;
  resolvedAt?: Date;
}

// ============================================
// GRID VALIDATION (shared by all modules)
// ============================================

export interface GridValidationIssue {
  id: string;
  field: string;
  severity: ValidationSeverity;
  message: string;
  suggestion?: string;
  autoFixable: boolean;
}

export interface GridValidationStatus {
  isValid: boolean;
  issues: GridValidationIssue[];
  lastValidatedAt: Date | null;
  validatedBy: 'ai' | 'user' | null;
}

// ============================================
// HR STRUCTURES (Module 1)
// ============================================

// 1.1 Legal Entity
export interface LegalEntity {
  id: string;
  code: string;
  name: string;
  description: string;
  country: string;
  currency: string;
  taxId: string;
  parentEntityId: string | null;
  status: 'active' | 'inactive' | 'pending';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 1.2 Cost Center
export interface CostCenter {
  id: string;
  code: string;
  name: string;
  description: string;
  legalEntityId: string;
  managerId: string | null;
  budgetAmount: number;
  currency: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 1.3 Office Location
export interface OfficeLocation {
  id: string;
  code: string;
  name: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  stateProvince: string;
  postalCode: string;
  country: string;
  timezone: string;
  locationType: 'headquarters' | 'branch' | 'remote-hub' | 'warehouse';
  capacity: number;
  legalEntityId: string;
  isPrimary: boolean;
  status: 'active' | 'inactive' | 'pending';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 1.4 Enterprise Structure
export interface EnterpriseStructure {
  id: string;
  code: string;
  name: string;
  description: string;
  structureType: 'division' | 'department' | 'team' | 'group';
  parentStructureId: string | null;
  legalEntityId: string;
  managerId: string | null;
  level: number;
  sortOrder: number;
  status: 'active' | 'inactive' | 'pending';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 1.5 Enterprise Unit
export interface EnterpriseUnit {
  id: string;
  code: string;
  name: string;
  description: string;
  unitType: 'business-unit' | 'profit-center' | 'cost-center' | 'service-center';
  parentUnitId: string | null;
  legalEntityId: string;
  enterpriseStructureId: string | null;
  managerId: string | null;
  headcount: number;
  budget: number;
  currency: string;
  status: 'active' | 'inactive' | 'pending';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// ============================================
// JOB CATALOG (Module 2 - Extended)
// ============================================

// 2.1 Job Template
export interface JobTemplate {
  id: string;
  code: string;
  name: string;
  description: string;
  jobFamilyId: string;
  baseResponsibilities: string[];
  baseQualifications: string[];
  baseCompetencies: string[];
  flsaDefault: 'exempt' | 'non-exempt';
  eeoCategory: string;
  status: 'active' | 'inactive' | 'draft';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 2.3 Job Level and Band
export interface JobLevelBand {
  id: string;
  code: string;
  name: string;
  description: string;
  levelNumber: number;
  bandName: string;
  minExperience: number;
  maxExperience: number;
  minSalary: number;
  maxSalary: number;
  midSalary: number;
  currency: string;
  careerTrack: 'individual-contributor' | 'management' | 'executive';
  status: 'active' | 'inactive';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 2.4 Job Mapping Template
export interface JobMappingTemplate {
  id: string;
  sourceJobCode: string;
  sourceJobTitle: string;
  targetJobFamilyId: string;
  targetJobLevelId: string;
  targetJobTemplateId: string | null;
  mappingRationale: string;
  confidenceScore: number;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy: string | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 2.5 Job Grade
export interface JobGrade {
  id: string;
  code: string;
  name: string;
  description: string;
  gradeLevel: number;
  minSalary: number;
  midSalary: number;
  maxSalary: number;
  currency: string;
  jobLevelBandId: string;
  bonusTargetPercent: number;
  equityEligible: boolean;
  status: 'active' | 'inactive';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 2.6 Step Progression
export interface StepProgression {
  id: string;
  code: string;
  name: string;
  jobGradeId: string;
  stepNumber: number;
  salaryAmount: number;
  currency: string;
  waitingPeriodMonths: number;
  autoProgressEnabled: boolean;
  performanceRequirement: 'meets-expectations' | 'exceeds-expectations' | 'none';
  status: 'active' | 'inactive';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// 2.7 Comp Eligibility Group
export interface CompEligibilityGroup {
  id: string;
  code: string;
  name: string;
  description: string;
  eligibilityType: 'bonus' | 'merit' | 'equity' | 'allowance' | 'benefit';
  eligibleJobGrades: string[];
  eligibleJobFamilies: string[];
  eligibleLegalEntities: string[];
  minTenureMonths: number;
  performanceRating: string | null;
  participationPercent: number;
  targetAmount: number | null;
  targetPercent: number | null;
  currency: string;
  effectiveDate: Date;
  endDate: Date | null;
  status: 'active' | 'inactive';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// ============================================
// POSITION MANAGEMENT (Module 3)
// ============================================

export interface PositionManagementDecision {
  id: string;
  positionCode: string;
  positionTitle: string;
  jobProfileId: string;
  departmentId: string;
  legalEntityId: string;
  locationId: string;
  costCenterId: string;
  reportsToPositionId: string | null;
  positionType: 'regular' | 'temporary' | 'contractor' | 'intern';
  employmentType: 'full-time' | 'part-time';
  fte: number;
  headcount: number;
  budgetedSalary: number;
  currency: string;
  requisitionRequired: boolean;
  approvalWorkflowId: string | null;
  status: 'open' | 'filled' | 'frozen' | 'closed';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

// ============================================
// WAG-WAS (Module 4)
// ============================================

export interface AssociateClassification {
  id: string;
  code: string;
  name: string;
  description: string;
  classificationType: 'employee' | 'contractor' | 'consultant' | 'temp' | 'intern';
  workRelationshipType: 'w2' | '1099' | 'corp-to-corp' | 'agency';
  payType: 'salary' | 'hourly' | 'daily' | 'project-based';
  benefitsEligible: boolean;
  overtimeEligible: boolean;
  ptoEligible: boolean;
  holidayEligible: boolean;
  retirementEligible: boolean;
  taxWithholdingRequired: boolean;
  i9Required: boolean;
  backgroundCheckRequired: boolean;
  legalEntityRestrictions: string[];
  minContractDuration: number | null;
  maxContractDuration: number | null;
  status: 'active' | 'inactive';
  effectiveDate: Date;
  endDate: Date | null;
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

export interface WorkRelationshipType {
  id: string;
  code: string;
  name: string;
  description: string;
  associateClassificationId: string;
  contractRequired: boolean;
  ndaRequired: boolean;
  ipAgreementRequired: boolean;
  approvalLevels: number;
  maxRenewalCount: number;
  status: 'active' | 'inactive';
  createdBy: 'ai' | 'user';
  createdAt: Date;
  updatedAt: Date;
  validationStatus?: GridValidationStatus;
}

export interface ComplianceScore {
  overall: number;
  byCategory: Record<string, number>;
  issueCount: {
    errors: number;
    warnings: number;
    info: number;
  };
  lastCheckedAt: Date;
}

// ============================================
// AGENT STATE
// ============================================

export interface AgentMessage {
  id: string;
  role: AgentRole;
  content: string;
  timestamp: Date;
  metadata?: {
    suggestions?: AgentSuggestion[];
    actions?: AgentAction[];
    generatedJobs?: JobProfile[];
  };
}

export interface AgentSuggestion {
  id: string;
  text: string;
  action: string;
  payload?: Record<string, unknown>;
}

export interface AgentAction {
  id: string;
  type: 'create' | 'update' | 'delete' | 'navigate' | 'validate';
  entityType: string;
  description: string;
  payload: Record<string, unknown>;
  status: 'pending' | 'applied' | 'rejected';
}

// ============================================
// UI STATE
// ============================================

export interface UINotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

// ============================================
// SLICE INTERFACES
// ============================================

export interface UISlice {
  sidebarCollapsed: boolean;
  agentSidebarOpen: boolean;
  commandPaletteOpen: boolean;
  activeModal: string | null;

  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleAgentSidebar: () => void;
  setAgentSidebarOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}

export interface AgentSlice {
  messages: AgentMessage[];
  isStreaming: boolean;
  isThinking: boolean;
  currentContext: ImplementationPhase;
  pendingActions: AgentAction[];

  addMessage: (message: Omit<AgentMessage, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updates: Partial<AgentMessage>) => void;
  setStreaming: (isStreaming: boolean) => void;
  setThinking: (isThinking: boolean) => void;
  setContext: (phase: ImplementationPhase) => void;
  addPendingAction: (action: Omit<AgentAction, 'id' | 'status'>) => string;
  applyAction: (actionId: string) => void;
  rejectAction: (actionId: string) => void;
  clearMessages: () => void;
}

export interface HRFoundationSlice {
  // Job Architecture
  jobFamilies: JobFamily[];
  jobProfiles: JobProfile[];
  jobLevels: JobLevel[];
  selectedJobId: string | null;

  // Org Structure
  orgUnits: OrgUnit[];
  selectedOrgUnitId: string | null;

  // Actions - Job Families
  addJobFamily: (family: Omit<JobFamily, 'id'>) => string;
  updateJobFamily: (id: string, updates: Partial<JobFamily>) => void;
  deleteJobFamily: (id: string) => void;

  // Actions - Job Profiles
  addJobProfile: (profile: Omit<JobProfile, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateJobProfile: (id: string, updates: Partial<JobProfile>) => void;
  deleteJobProfile: (id: string) => void;
  setSelectedJob: (id: string | null) => void;
  bulkAddJobProfiles: (profiles: Omit<JobProfile, 'id' | 'createdAt' | 'updatedAt'>[]) => void;

  // Actions - Org Units
  addOrgUnit: (unit: Omit<OrgUnit, 'id'>) => string;
  updateOrgUnit: (id: string, updates: Partial<OrgUnit>) => void;
  deleteOrgUnit: (id: string) => void;
  setSelectedOrgUnit: (id: string | null) => void;
}

export interface HRStructuresSlice {
  // Data
  legalEntities: LegalEntity[];
  costCenters: CostCenter[];
  officeLocations: OfficeLocation[];
  enterpriseStructures: EnterpriseStructure[];
  enterpriseUnits: EnterpriseUnit[];

  // Actions - Legal Entities
  setLegalEntities: (entities: LegalEntity[]) => void;
  addLegalEntity: (entity: Omit<LegalEntity, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateLegalEntity: (id: string, updates: Partial<LegalEntity>) => void;
  deleteLegalEntities: (ids: string[]) => void;

  // Actions - Cost Centers
  setCostCenters: (centers: CostCenter[]) => void;
  addCostCenter: (center: Omit<CostCenter, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateCostCenter: (id: string, updates: Partial<CostCenter>) => void;
  deleteCostCenters: (ids: string[]) => void;

  // Actions - Office Locations
  setOfficeLocations: (locations: OfficeLocation[]) => void;
  addOfficeLocation: (location: Omit<OfficeLocation, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateOfficeLocation: (id: string, updates: Partial<OfficeLocation>) => void;
  deleteOfficeLocations: (ids: string[]) => void;

  // Actions - Enterprise Structures
  setEnterpriseStructures: (structures: EnterpriseStructure[]) => void;
  addEnterpriseStructure: (structure: Omit<EnterpriseStructure, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateEnterpriseStructure: (id: string, updates: Partial<EnterpriseStructure>) => void;
  deleteEnterpriseStructures: (ids: string[]) => void;

  // Actions - Enterprise Units
  setEnterpriseUnits: (units: EnterpriseUnit[]) => void;
  addEnterpriseUnit: (unit: Omit<EnterpriseUnit, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateEnterpriseUnit: (id: string, updates: Partial<EnterpriseUnit>) => void;
  deleteEnterpriseUnits: (ids: string[]) => void;
}

export interface JobCatalogSlice {
  // Data
  jobTemplates: JobTemplate[];
  jobLevelBands: JobLevelBand[];
  jobMappingTemplates: JobMappingTemplate[];
  jobGrades: JobGrade[];
  stepProgressions: StepProgression[];
  compEligibilityGroups: CompEligibilityGroup[];

  // Actions - Job Templates
  setJobTemplates: (templates: JobTemplate[]) => void;
  addJobTemplate: (template: Omit<JobTemplate, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateJobTemplate: (id: string, updates: Partial<JobTemplate>) => void;
  deleteJobTemplates: (ids: string[]) => void;

  // Actions - Job Level Bands
  setJobLevelBands: (bands: JobLevelBand[]) => void;
  addJobLevelBand: (band: Omit<JobLevelBand, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateJobLevelBand: (id: string, updates: Partial<JobLevelBand>) => void;
  deleteJobLevelBands: (ids: string[]) => void;

  // Actions - Job Mapping Templates
  setJobMappingTemplates: (mappings: JobMappingTemplate[]) => void;
  addJobMappingTemplate: (mapping: Omit<JobMappingTemplate, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateJobMappingTemplate: (id: string, updates: Partial<JobMappingTemplate>) => void;
  deleteJobMappingTemplates: (ids: string[]) => void;

  // Actions - Job Grades
  setJobGrades: (grades: JobGrade[]) => void;
  addJobGrade: (grade: Omit<JobGrade, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateJobGrade: (id: string, updates: Partial<JobGrade>) => void;
  deleteJobGrades: (ids: string[]) => void;

  // Actions - Step Progressions
  setStepProgressions: (progressions: StepProgression[]) => void;
  addStepProgression: (progression: Omit<StepProgression, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateStepProgression: (id: string, updates: Partial<StepProgression>) => void;
  deleteStepProgressions: (ids: string[]) => void;

  // Actions - Comp Eligibility Groups
  setCompEligibilityGroups: (groups: CompEligibilityGroup[]) => void;
  addCompEligibilityGroup: (group: Omit<CompEligibilityGroup, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateCompEligibilityGroup: (id: string, updates: Partial<CompEligibilityGroup>) => void;
  deleteCompEligibilityGroups: (ids: string[]) => void;
}

export interface PositionManagementSlice {
  positions: PositionManagementDecision[];

  setPositions: (positions: PositionManagementDecision[]) => void;
  addPosition: (position: Omit<PositionManagementDecision, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updatePosition: (id: string, updates: Partial<PositionManagementDecision>) => void;
  deletePositions: (ids: string[]) => void;
}

export interface WagWasSlice {
  associateClassifications: AssociateClassification[];
  workRelationshipTypes: WorkRelationshipType[];

  setAssociateClassifications: (classifications: AssociateClassification[]) => void;
  addAssociateClassification: (classification: Omit<AssociateClassification, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateAssociateClassification: (id: string, updates: Partial<AssociateClassification>) => void;
  deleteAssociateClassifications: (ids: string[]) => void;

  setWorkRelationshipTypes: (types: WorkRelationshipType[]) => void;
  addWorkRelationshipType: (type: Omit<WorkRelationshipType, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateWorkRelationshipType: (id: string, updates: Partial<WorkRelationshipType>) => void;
  deleteWorkRelationshipTypes: (ids: string[]) => void;
}

// ============================================
// COMBINED STORE
// ============================================

export interface ImplementationState extends
  UISlice,
  AgentSlice,
  HRFoundationSlice,
  HRStructuresSlice,
  JobCatalogSlice,
  PositionManagementSlice,
  WagWasSlice {
  currentPhase: ImplementationPhase;
  phaseStatus: Record<ImplementationPhase, PhaseStatus>;
  implementationId: string | null;

  setCurrentPhase: (phase: ImplementationPhase) => void;
  updatePhaseStatus: (phase: ImplementationPhase, status: PhaseStatus) => void;
  initializeImplementation: (id: string) => void;
  resetStore: () => void;
}
