export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: 'data' | 'software' | 'consulting' | 'bi';
  icon: string; // lucide icon name
  benefits: string[];
  features: string[];
  techStack: string[];
  complexityOptions: {
    label: string;
    factor: number;
    description: string;
  }[];
}

export interface PipelineLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'success' | 'error';
  source: string;
  message: string;
}

export interface DashboardMetric {
  name: string;
  value: number;
  change: number;
  suffix: string;
}

export interface CalculationInput {
  serviceType: 'data' | 'software' | 'consulting' | 'bi';
  dataVolume: 'low' | 'medium' | 'high' | 'ultra';
  systemsCount: number;
  urgency: 'flexible' | 'standard' | 'express';
  slaRequired: 'basic' | 'business' | 'enterprise';
}

export interface EstimationResult {
  minPrice: number;
  maxPrice: number;
  minDuration: number; // in weeks
  maxDuration: number; // in weeks
  recommendedTeam: string[];
  keyDeliverables: string[];
}

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  serviceInterest: string;
  details: string;
  budgetEst?: string;
  submittedAt: string;
}
