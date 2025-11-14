import type { ValidationResult } from '@/types';

export class JsonValidator {
  /**
   * Validate and parse JSON string
   */
  static validateJson(jsonString: string): ValidationResult {
    try {
      if (!jsonString || jsonString.trim() === '') {
        return {
          isValid: false,
          error: 'Empty JSON string provided'
        };
      }

      const parsed = JSON.parse(jsonString);
      return {
        isValid: true,
        data: parsed
      };
    } catch (error) {
      if (error instanceof SyntaxError) {
        return {
          isValid: false,
          error: `Invalid JSON: ${error.message}`
        };
      }
      return {
        isValid: false,
        error: 'Failed to validate JSON'
      };
    }
  }

  /**
   * Format JSON string with proper indentation
   */
  static formatJson(jsonString: string, indent: number = 2): string {
    try {
      const parsed = JSON.parse(jsonString);
      return JSON.stringify(parsed, null, indent);
    } catch {
      return jsonString; // Return original if parsing fails
    }
  }

  /**
   * Enhanced JSON validation with detailed error information
   */
  static validateJsonWithDetails(jsonString: string): ValidationResult & { 
    lineNumber?: number; 
    columnNumber?: number; 
    suggestions?: string[] 
  } {
    try {
      if (!jsonString || jsonString.trim() === '') {
        return {
          isValid: false,
          error: 'Empty JSON string provided',
          suggestions: ['Enter valid JSON data', 'Try: {"key": "value"}']
        };
      }

      const parsed = JSON.parse(jsonString);
      return {
        isValid: true,
        data: parsed,
        suggestions: ['JSON is valid and ready for conversion!']
      };
    } catch (error) {
      if (error instanceof SyntaxError) {
        // Extract line/column information if available
        const match = error.message.match(/at position (\d+)/);
        const position = match ? parseInt(match[1]) : 0;
        
        // Calculate approximate line and column
        const lines = jsonString.substring(0, position).split('\n');
        const lineNumber = lines.length;
        const columnNumber = lines[lines.length - 1].length + 1;

        return {
          isValid: false,
          error: `JSON Syntax Error: ${error.message}`,
          lineNumber,
          columnNumber,
          suggestions: [
            'Check for missing quotes around strings',
            'Ensure all brackets and braces are properly closed',
            'Remove trailing commas',
            'Use double quotes for strings, not single quotes'
          ]
        };
      }
      return {
        isValid: false,
        error: 'Failed to validate JSON',
        suggestions: ['Check your JSON syntax']
      };
    }
  }

  /**
   * Get suggestions for optimizing data structure for TOON
   */
  static getToonOptimizationSuggestions(data: any): string[] {
    const suggestions: string[] = [];

    if (!data || typeof data !== 'object') {
      suggestions.push('Convert primitive values to objects for better TOON efficiency');
      return suggestions;
    }

    if (Array.isArray(data)) {
      if (data.length === 0) {
        suggestions.push('Add items to your array for meaningful TOON conversion');
      } else if (data.length > 0) {
        const firstItem = data[0];
        if (typeof firstItem !== 'object') {
          suggestions.push('Consider wrapping array items in objects for better structure');
        } else {
          // Check uniformity
          const keys = Object.keys(firstItem);
          const uniform = data.every(item => 
            typeof item === 'object' && 
            item !== null &&
            Object.keys(item).length === keys.length
          );
          
          if (!uniform) {
            suggestions.push('Make array items have consistent fields for maximum token reduction');
            suggestions.push('Remove or normalize optional fields across all array items');
          } else {
            suggestions.push('Perfect! Uniform array structure will achieve excellent token reduction');
          }
        }
      }
    } else {
      // Regular object
      const values = Object.values(data);
      const hasArrays = values.some(v => Array.isArray(v));
      const hasObjects = values.some(v => typeof v === 'object' && v !== null && !Array.isArray(v));
      
      if (!hasArrays && !hasObjects) {
        suggestions.push('Simple object - consider grouping related data into arrays for better TOON efficiency');
      } else if (hasArrays) {
        suggestions.push('Great! Objects with arrays achieve good TOON compression');
      } else if (hasObjects) {
        suggestions.push('Nested objects work well with TOON key folding feature');
      }
    }

    return suggestions;
  }
}