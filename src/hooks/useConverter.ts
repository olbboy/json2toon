import { useState, useCallback, useEffect } from 'react';
import { ToonConverter } from '@/services/toonConverter';
import { JsonValidator } from '@/services/jsonValidator';
import { TokenizerService } from '@/services/tokenizer';
import { calculateSavings, debounce } from '@/utils/calculations';
import type { ConversionResult, SupportedModel, ConversionStats, ValidationResult } from '@/types';

export interface UseConverterReturn {
  jsonInput: string;
  setJsonInput: (value: string) => void;
  toonOutput: string;
  originalTokens: number;
  convertedTokens: number;
  conversionStats: ConversionStats | null;
  selectedModel: SupportedModel;
  setSelectedModel: (model: SupportedModel) => void;
  isValidJson: boolean;
  validationError: string | null;
  isConverting: boolean;
  conversionError: string | null;
  convertToToon: () => void;
  clearAll: () => void;
  copyToClipboard: (text: string) => Promise<boolean>;
}

export function useConverter(): UseConverterReturn {
  const [jsonInput, setJsonInputInternal] = useState('');
  const [toonOutput, setToonOutput] = useState('');
  const [originalTokens, setOriginalTokens] = useState(0);
  const [convertedTokens, setConvertedTokens] = useState(0);
  const [conversionStats, setConversionStats] = useState<ConversionStats | null>(null);
  const [selectedModel, setSelectedModel] = useState<SupportedModel>('gpt-4o');
  const [isValidJson, setIsValidJson] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionError, setConversionError] = useState<string | null>(null);

  // Debounced token counting for input
  const debouncedCountTokens = useCallback(
    debounce(async (text: string, model: SupportedModel) => {
      if (!text.trim()) {
        setOriginalTokens(0);
        return;
      }

      const result = await TokenizerService.countTokens(text, model);
      if (!result.error) {
        setOriginalTokens(result.count);
      }
    }, 300),
    []
  );

  // Debounced JSON validation
  const debouncedValidateJson = useCallback(
    debounce((jsonString: string) => {
      if (!jsonString.trim()) {
        setIsValidJson(false);
        setValidationError(null);
        return;
      }

      const validation: ValidationResult = JsonValidator.validateJson(jsonString);
      setIsValidJson(validation.isValid);
      setValidationError(validation.error || null);
    }, 300),
    []
  );

  // Set JSON input with validation and token counting
  const setJsonInput = useCallback((value: string) => {
    setJsonInputInternal(value);
    debouncedValidateJson(value);
    debouncedCountTokens(value, selectedModel);
  }, [selectedModel, debouncedValidateJson, debouncedCountTokens]);

  // Convert JSON to TOON
  const convertToToon = useCallback(async () => {
    if (!isValidJson || !jsonInput.trim()) {
      setConversionError('Please provide valid JSON input');
      return;
    }

    setIsConverting(true);
    setConversionError(null);

    try {
      const validation = JsonValidator.validateJson(jsonInput);
      if (!validation.isValid || !validation.data) {
        setConversionError(validation.error || 'Invalid JSON');
        return;
      }

      const conversionResult: ConversionResult = ToonConverter.convertJsonToToon(validation.data);
      
      if (!conversionResult.success || !conversionResult.data) {
        setConversionError(conversionResult.error || 'Conversion failed');
        return;
      }

      setToonOutput(conversionResult.data);

      // Count tokens in TOON output
      const toonTokenResult = await TokenizerService.countTokens(conversionResult.data, selectedModel);
      if (!toonTokenResult.error) {
        setConvertedTokens(toonTokenResult.count);
        
        // Calculate savings
        const stats = calculateSavings(originalTokens, toonTokenResult.count, selectedModel);
        setConversionStats(stats);
      }
    } catch (error) {
      setConversionError(error instanceof Error ? error.message : 'Unknown error occurred');
    } finally {
      setIsConverting(false);
    }
  }, [jsonInput, isValidJson, originalTokens, selectedModel]);

  // Clear all inputs and outputs
  const clearAll = useCallback(() => {
    setJsonInputInternal('');
    setToonOutput('');
    setOriginalTokens(0);
    setConvertedTokens(0);
    setConversionStats(null);
    setIsValidJson(false);
    setValidationError(null);
    setConversionError(null);
  }, []);

  // Copy text to clipboard
  const copyToClipboard = useCallback(async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }, []);

  // Update token counts when model changes
  useEffect(() => {
    if (jsonInput.trim()) {
      debouncedCountTokens(jsonInput, selectedModel);
    }
    if (toonOutput.trim()) {
      debouncedCountTokens(toonOutput, selectedModel);
    }
  }, [selectedModel, debouncedCountTokens, jsonInput, toonOutput]);

  return {
    jsonInput,
    setJsonInput,
    toonOutput,
    originalTokens,
    convertedTokens,
    conversionStats,
    selectedModel,
    setSelectedModel,
    isValidJson,
    validationError,
    isConverting,
    conversionError,
    convertToToon,
    clearAll,
    copyToClipboard
  };
}