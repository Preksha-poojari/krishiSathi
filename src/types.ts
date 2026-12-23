export type AppView = 'home' | 'advisory' | 'organic' | 'account' | 'admin' | 'about';

export type IssueType = 'Insect Pest' | 'Fungal Disease' | 'Viral Vector' | 'Bacterial Disease';

export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface CropAdvisory {
  id: string;
  crop: string;
  season: string;
  pestOrDisease: string;
  issueType: IssueType;
  riskLevel: RiskLevel;
  symptoms: string;
  etlThreshold: string;
  chemicalTreatment: string;
  activeIngredient: string;
  dosagePerLiter: number;
  dosageUnit: 'mL' | 'g';
  waterPerAcreLiters: number;
  applicationTiming: string;
  sprayIntervalDays: number;
  waitingPeriodDays: number;
  ppePrecautions: string[];
  overuseWarning: string;
  organicAlternative: string;
  organicPreparation: string;
  organicApplication: string;
  culturalPractice: string;
  sourceCitation: string;
  updatedAt: string;
}

export type OrganicCategory =
  | 'Bio-Sprays'
  | 'Bio-Pesticides'
  | 'Soil Health'
  | 'Crop Planning'
  | 'IPM';

export interface OrganicArticle {
  id: string;
  title: string;
  category: OrganicCategory;
  readMinutes: number;
  summary: string;
  materials: string[];
  steps: string[];
  applicationSchedule: string;
  keyBenefits: string[];
  sourceCitation: string;
  updatedAt: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'farmer' | 'admin';
  phone: string;
  location: string;
  state: string;
  farmSizeAcres: number;
  primaryCrops: string[];
  createdAt: string;
}

export type QueryStatus = 'Open' | 'Answered';

export interface FarmerQuery {
  id: string;
  userId: string;
  farmerName: string;
  location: string;
  crop: string;
  subject: string;
  message: string;
  status: QueryStatus;
  adminReply?: string;
  repliedAt?: string;
  createdAt: string;
}

export interface SprayLogEntry {
  id: string;
  userId: string;
  advisoryId: string;
  crop: string;
  pestOrDisease: string;
  treatmentUsed: string;
  treatmentType: 'Chemical' | 'Organic';
  dateApplied: string;
  areaAcres: number;
  waitingPeriodDays: number;
  safeHarvestDate: string;
  notes: string;
}
