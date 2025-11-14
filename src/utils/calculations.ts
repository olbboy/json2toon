import type { ConversionStats, SupportedModel } from '@/types';

/**
 * Calculate token savings statistics
 */
export function calculateSavings(
  originalTokens: number,
  convertedTokens: number,
  model: SupportedModel
): ConversionStats {
  const savedTokens = Math.max(0, originalTokens - convertedTokens);
  const savingsPercentage = originalTokens > 0 ? (savedTokens / originalTokens) * 100 : 0;

  return {
    originalTokens,
    convertedTokens,
    savedTokens,
    savingsPercentage: Math.round(savingsPercentage * 10) / 10, // Round to 1 decimal
    model
  };
}

/**
 * Format number with thousand separators
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat().format(num);
}

/**
 * Format percentage display
 */
export function formatPercentage(percentage: number): string {
  return `${percentage.toFixed(1)}%`;
}

/**
 * Debounce function for input handling
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}