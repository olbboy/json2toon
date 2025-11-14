// Core types for the JSON to TOON converter

export interface ConversionResult {
  success: boolean;
  data?: string;
  error?: string;
  tokenSavings?: number;
  originalTokens?: number;
  convertedTokens?: number;
}

export interface TokenCountResult {
  count: number;
  model: string;
  error?: string;
}

export type SupportedModel = 'gpt-4' | 'gpt-4o' | 'gpt-3.5-turbo' | 'claude-3' | 'claude-3.5';

export interface ConversionStats {
  originalTokens: number;
  convertedTokens: number;
  savedTokens: number;
  savingsPercentage: number;
  model: SupportedModel;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  data?: any;
}

export interface EnhancedValidationResult extends ValidationResult {
  lineNumber?: number;
  columnNumber?: number;
  suggestions?: string[];
}

export interface ToonSuitabilityResult {
  suitable: boolean;
  reason?: string;
  suggestions?: string;
  optimizationTips?: string[];
}