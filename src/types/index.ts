export type BusinessStage =
  | 'exploring'
  | 'planning_launch'
  | 'already_selling'
  | 'registration_in_progress'
  | 'already_registered';

export type BusinessActivity =
  | 'products_retail'
  | 'ecommerce'
  | 'services'
  | 'manufacturing'
  | 'food'
  | 'technology'
  | 'import_export'
  | 'other';

export type BusinessStructure =
  | 'sole_proprietorship'
  | 'partnership_firm'
  | 'partnership'
  | 'llp'
  | 'opc'
  | 'pvt_ltd'
  | 'public_ltd'
  | 'other_unsure';

export type OwnershipModel =
  | 'single'
  | 'multiple'
  | 'undecided';

export type OperatingLocations =
  | 'single_state'
  | 'multi_state'
  | 'online_nationwide'
  | 'international';

export type PremisesType =
  | 'home'
  | 'rented'
  | 'owned'
  | 'shared_virtual'
  | 'undecided';

export type EmployeeTier =
  | 'solo'
  | '1_to_9'
  | '10_to_19'
  | '20_plus'
  | 'undecided';

export interface ExistingRegistrationRecord {
  type: string;
  label: string;
  status: 'completed' | 'in_progress';
  registrationNumber?: string;
}

export interface CompanyProfile {
  id: string;
  userId: string;
  name: string;
  founderName: string;
  state: string; // Registered office / primary State or UT (synced with registeredOfficeState)
  city: string; // District or City (synced with registeredOfficeDistrict)
  registeredOfficeState?: string; // Primary legal & ROC jurisdiction
  registeredOfficeDistrict?: string; // Primary registration district
  needsLocationConfirmation?: boolean; // Flagged when legacy data lacked explicit state/district
  additionalLocations?: string[]; // Multiple operating states if multi-state
  operatingStates?: string[]; // Operating states list (synced with additionalLocations)
  stage: BusinessStage;
  activity: BusinessActivity;
  structure: BusinessStructure;
  ownership: OwnershipModel;
  operatingLocations: OperatingLocations;
  premises: PremisesType;
  employees: EmployeeTier;
  existingRegistrations: ExistingRegistrationRecord[];
  createdAt: string;
  updatedAt: string;
}

export type ApplicabilityStatus =
  | 'verified_applicable'
  | 'conditional'
  | 'potentially_applicable'
  | 'needs_confirmation'
  | 'source_review_required'
  | 'not_indicated'
  | 'professional_review_recommended'
  | 'source_verification_pending';

export type TaskStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'needs_review';

export type LayerType =
  | 'layer1_central'
  | 'layer2_state'
  | 'layer3_conditional';

export interface SubTask {
  id: string;
  title: string;
  description: string;
  officialFormName?: string;
  estimatedDays?: string;
  isPreparationStep: boolean; // Distinction between preparation step and official registration grant
}

export interface OfficialSourceReference {
  id: string;
  title: string;
  url: string;
  jurisdiction: string;
  legalProvision?: string;
  lastVerifiedDate: string;
  reviewStatus: 'verified' | 'awaiting_verification';
  reviewerRole?: string;
  effectiveDate?: string;
  nextReviewDate?: string;
}

export interface MissingQuestionPrompt {
  field: keyof CompanyProfile;
  question: string;
  options: { label: string; value: string }[];
}

export interface ApplicabilityResult {
  status: ApplicabilityStatus;
  reason: string;
  triggeringAnswer: string;
  jurisdiction: string;
  conditionsRemaining: string[];
  missingQuestion?: MissingQuestionPrompt;
}

export interface ComplianceTask {
  id: string;
  categoryId: string;
  categoryName: string;
  title: string;
  shortDescription: string;
  detailedGuidance: string;
  layer: LayerType;
  officialSource: OfficialSourceReference;
  subtasks: SubTask[];
  priorityRank: number;
  ruleId: string;
  ruleVersion: string;
  proOnly?: boolean;
  evaluatesApplicability: (company: CompanyProfile) => ApplicabilityResult;
}

export interface UserTaskProgress {
  id: string;
  companyId: string;
  userId: string;
  taskId: string;
  status: TaskStatus;
  isOfficiallyGranted: boolean;
  completedSubtaskIds: string[];
  notes: string;
  updatedAt: string;
}

export interface CompanyNote {
  id: string;
  companyId: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  plan: 'free' | 'pro';
  isGuest: boolean;
  createdAt: string;
}

export interface PlanEntitlement {
  plan: 'free' | 'pro';
  maxCompanies: number;
  hasAdvancedGuidance: boolean;
  hasStateDeepDive: boolean;
  hasExportReport: boolean;
  hasPriorityRoadmap: boolean;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  department: string;
  ministryOrState: string;
  geography: 'central' | 'state';
  stateName?: string;
  shortDescription: string;
  intendedBeneficiaries: string;
  eligibilityCriteria: string[];
  benefitType: string;
  verifiedBenefitLimit?: string;
  applicationWindow?: string;
  officialPortalUrl: string;
  officialApplicationUrl?: string;
  lastVerifiedDate: string; // e.g. "2026-03-20"
  verificationStatus: 'verified_official_portal' | 'verification_needed';
  applicableStructures?: BusinessStructure[];
  applicableActivities?: BusinessActivity[];
  applicableStages?: BusinessStage[];
}
