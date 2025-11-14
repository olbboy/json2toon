import { useState } from 'react';
import { TokenStats } from './TokenStats';

interface InputPanelProps {
  jsonInput: string;
  onInputChange: (value: string) => void;
  originalTokens: number;
  isValidJson: boolean;
  validationError: string | null;
  onConvert: () => void;
  onClear: () => void;
  isConverting: boolean;
  className?: string;
}

export function InputPanel({ 
  jsonInput, 
  onInputChange, 
  originalTokens,
  isValidJson,
  validationError,
  onConvert,
  onClear,
  isConverting,
  className = '' 
}: InputPanelProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const jsonFile = files.find(file => 
      file.type === 'application/json' || file.name.endsWith('.json')
    );
    
    if (jsonFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        onInputChange(content);
      };
      reader.readAsText(jsonFile);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        onInputChange(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">JSON Input</h2>
        <div className="flex space-x-2">
          <label className="cursor-pointer text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md transition-colors">
            Upload JSON
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <button
            onClick={onClear}
            className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      <div 
        className={`relative ${isDragging ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <textarea
          value={jsonInput}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Paste your JSON here or drag & drop a JSON file..."
          className={`w-full h-64 p-3 border rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
            validationError ? 'border-red-300 bg-red-50' : 
            isValidJson && jsonInput ? 'border-green-300 bg-green-50' : 
            'border-gray-300'
          }`}
        />
        {isDragging && (
          <div className="absolute inset-0 bg-blue-50 bg-opacity-80 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center">
            <p className="text-blue-700 font-medium">Drop JSON file here</p>
          </div>
        )}
      </div>

      {validationError && (
        <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2">
          {validationError}
        </div>
      )}

      {isValidJson && jsonInput && !validationError && (
        <div className="mt-2 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md p-2">
          Valid JSON ✓
        </div>
      )}

      <div className="mt-4">
        <TokenStats 
          originalTokens={originalTokens}
        />
      </div>

      <div className="mt-4">
        <button
          onClick={onConvert}
          disabled={!isValidJson || !jsonInput.trim() || isConverting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          {isConverting ? 'Converting...' : 'Convert to TOON'}
        </button>
      </div>
    </div>
  );
}