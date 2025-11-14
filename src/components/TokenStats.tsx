import { formatNumber, formatPercentage } from '@/utils/calculations';
import type { ConversionStats } from '@/types';

interface TokenStatsProps {
  originalTokens: number;
  convertedTokens?: number;
  conversionStats?: ConversionStats | null;
  className?: string;
}

export function TokenStats({ 
  originalTokens, 
  convertedTokens, 
  conversionStats, 
  className = '' 
}: TokenStatsProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-600">JSON Tokens:</span>
        <span className="font-semibold">{formatNumber(originalTokens)}</span>
      </div>
      
      {convertedTokens !== undefined && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">TOON Tokens:</span>
          <span className="font-semibold">{formatNumber(convertedTokens)}</span>
        </div>
      )}
      
      {conversionStats && (
        <>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Saved:</span>
            <span className="font-semibold text-green-600">
              {formatNumber(conversionStats.savedTokens)}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Savings:</span>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-green-600">
                {formatPercentage(conversionStats.savingsPercentage)}
              </span>
              {conversionStats.savingsPercentage > 0 && (
                <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 transition-all duration-500"
                    style={{ width: `${Math.min(conversionStats.savingsPercentage, 100)}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}