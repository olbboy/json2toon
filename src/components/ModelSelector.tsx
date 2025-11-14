import type { SupportedModel } from '@/types';

interface ModelSelectorProps {
  selectedModel: SupportedModel;
  onModelChange: (model: SupportedModel) => void;
  className?: string;
}

const MODEL_OPTIONS: { value: SupportedModel; label: string }[] = [
  { value: 'gpt-4o', label: 'GPT-4o' },
  { value: 'gpt-4', label: 'GPT-4' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'claude-3', label: 'Claude 3' },
  { value: 'claude-3.5', label: 'Claude 3.5' },
];

export function ModelSelector({ selectedModel, onModelChange, className = '' }: ModelSelectorProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <label htmlFor="model-select" className="text-sm font-medium text-gray-700">
        Model:
      </label>
      <select
        id="model-select"
        value={selectedModel}
        onChange={(e) => onModelChange(e.target.value as SupportedModel)}
        className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      >
        {MODEL_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}