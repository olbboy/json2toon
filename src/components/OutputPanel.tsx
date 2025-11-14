import { useState } from 'react';
import { TokenStats } from './TokenStats';
import type { ConversionStats } from '@/types';

interface OutputPanelProps {
  toonOutput: string;
  convertedTokens: number;
  conversionStats: ConversionStats | null;
  conversionError: string | null;
  onCopy: (text: string) => Promise<boolean>;
  className?: string;
}

export function OutputPanel({ 
  toonOutput, 
  convertedTokens,
  conversionStats,
  conversionError,
  onCopy,
  className = '' 
}: OutputPanelProps) {
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  const handleCopy = async () => {
    if (!toonOutput) return;
    
    const success = await onCopy(toonOutput);
    if (success) {
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(null), 2000);
    } else {
      setCopySuccess('Copy failed');
      setTimeout(() => setCopySuccess(null), 2000);
    }
  };

  const handleDownload = () => {
    if (!toonOutput) return;
    
    const blob = new Blob([toonOutput], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted.toon';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">TOON Output</h2>
        <div className="flex space-x-2">
          <button
            onClick={handleCopy}
            disabled={!toonOutput}
            className="text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 px-3 py-1 rounded-md transition-colors"
          >
            {copySuccess || 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            disabled={!toonOutput}
            className="text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 px-3 py-1 rounded-md transition-colors"
          >
            Download
          </button>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={toonOutput}
          readOnly
          placeholder="TOON format will appear here..."
          className={`w-full h-64 p-3 border rounded-lg resize-none bg-gray-50 ${
            conversionError ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {!toonOutput && !conversionError && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="text-gray-400 text-center">
              Convert JSON to see TOON output
              <br />
              <span className="text-sm">Token-Oriented Object Notation</span>
            </p>
          </div>
        )}
      </div>

      {conversionError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2">
          Conversion Error: {conversionError}
        </div>
      )}

      {toonOutput && !conversionError && (
        <div className="mt-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-2">
          Conversion successful ✓
        </div>
      )}

      <div className="mt-4">
        <TokenStats 
          originalTokens={conversionStats?.originalTokens || 0}
          convertedTokens={convertedTokens}
          conversionStats={conversionStats}
        />
      </div>

      {conversionStats && conversionStats.savingsPercentage > 0 && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-green-700 font-medium">
                You saved {conversionStats.savedTokens.toLocaleString()} tokens!
              </p>
              <p className="text-xs text-green-600">
                That's {conversionStats.savingsPercentage.toFixed(1)}% fewer tokens for your LLM prompts
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}