import { encode, decode, type EncodeOptions } from '@toon-format/toon';
import type { ConversionResult } from '@/types';

export class ToonConverter {
  /**
   * Default encoding options optimized for LLM token efficiency
   */
  private static readonly DEFAULT_OPTIONS: EncodeOptions = {
    indent: 2,           // 2-space indentation required for decoder compatibility
    delimiter: ',',      // Comma delimiter for best compatibility  
    keyFolding: 'safe',  // Enable key folding for nested structures
    flattenDepth: 3      // Reasonable depth for flattening
  };

  /**
   * Convert JSON to TOON format using official specification
   */
  static convertJsonToToon(jsonData: any, options?: EncodeOptions): ConversionResult {
    try {
      // Validate input
      if (!jsonData) {
        return {
          success: false,
          error: 'No data provided for conversion'
        };
      }

      // Use official TOON library with optimized options
      const encodeOptions = { ...this.DEFAULT_OPTIONS, ...options };
      const toonResult = encode(jsonData, encodeOptions);

      // Validate output format
      const validationResult = this.validateToonFormat(toonResult);
      if (!validationResult.isValid) {
        return {
          success: false,
          error: `Invalid TOON format generated: ${validationResult.error}`
        };
      }

      return {
        success: true,
        data: toonResult
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to convert to TOON format'
      };
    }
  }

  /**
   * Validate TOON format against official specification
   */
  private static validateToonFormat(toonData: string): { isValid: boolean; error?: string } {
    try {
      // Basic format validation
      if (!toonData || typeof toonData !== 'string') {
        return { isValid: false, error: 'Output is not a valid string' };
      }

      // Check for TOON format markers (arrays should have [length] syntax)
      const lines = toonData.split('\n');
      let hasValidFormat = false;

      for (const line of lines) {
        // Look for array format: name[count]{fields}: or name[count]:
        if (line.includes('[') && line.includes(']:')) {
          hasValidFormat = true;
          break;
        }
        // Look for simple key-value format: key: value
        if (line.includes(':') && !line.startsWith(' ')) {
          hasValidFormat = true;
          break;
        }
      }

      if (!hasValidFormat) {
        return { isValid: false, error: 'Output does not contain valid TOON format markers' };
      }

      return { isValid: true };
    } catch (error) {
      return { isValid: false, error: 'Failed to validate TOON format' };
    }
  }

  /**
   * Convert TOON back to JSON format using official decoder
   */
  static convertToonToJson(toonData: string): ConversionResult {
    try {
      if (!toonData || typeof toonData !== 'string') {
        return {
          success: false,
          error: 'Invalid TOON data provided - must be a non-empty string'
        };
      }

      // Validate TOON format before decoding
      const validation = this.validateToonFormat(toonData);
      if (!validation.isValid) {
        return {
          success: false,
          error: `Invalid TOON format: ${validation.error}`
        };
      }

      // Use official TOON library decoder
      const jsonResult = decode(toonData);

      return {
        success: true,
        data: JSON.stringify(jsonResult, null, 2)
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? `Failed to decode TOON: ${error.message}` : 'Unknown decoding error'
      };
    }
  }

  /**
   * Check if data structure is suitable for TOON format
   * TOON works best with uniform arrays and simple objects
   */
  static isSuitableForToon(data: any): { suitable: boolean; reason?: string; suggestions?: string } {
    if (!data || (typeof data !== 'object')) {
      return { 
        suitable: false, 
        reason: 'Data must be an object or array',
        suggestions: 'Provide a valid JavaScript object or array'
      };
    }

    // Check for arrays with uniform objects
    if (Array.isArray(data) && data.length > 0) {
      const firstItem = data[0];
      if (typeof firstItem === 'object' && firstItem !== null) {
        const keys = Object.keys(firstItem);
        const allUniform = data.every(item => 
          typeof item === 'object' && 
          item !== null &&
          Object.keys(item).length === keys.length &&
          keys.every(key => key in item)
        );
        
        if (allUniform) {
          return { 
            suitable: true,
            suggestions: `Excellent! Uniform array of ${data.length} items with ${keys.length} fields will achieve maximum token reduction.`
          };
        } else {
          return { 
            suitable: true, 
            reason: 'Array items have different structures',
            suggestions: 'TOON will still work but may not achieve optimal token reduction. Consider normalizing your data structure.'
          };
        }
      }
      return { 
        suitable: true, 
        reason: 'Array contains non-object items',
        suggestions: 'TOON will work but performs best with arrays of objects'
      };
    }

    // Check for objects containing arrays
    if (typeof data === 'object' && !Array.isArray(data)) {
      const values = Object.values(data);
      const hasArrayValues = values.some(value => Array.isArray(value));
      const hasObjectValues = values.some(value => typeof value === 'object' && value !== null && !Array.isArray(value));
      
      if (hasArrayValues) {
        return { 
          suitable: true,
          suggestions: 'Good structure for TOON! Objects with array properties achieve good token reduction.'
        };
      }
      
      if (hasObjectValues) {
        return { 
          suitable: true, 
          reason: 'Nested object structure',
          suggestions: 'TOON will work with key folding enabled for nested structures.'
        };
      }

      return { 
        suitable: true,
        suggestions: 'Simple object structure - will achieve moderate token reduction.'
      };
    }

    return { 
      suitable: true,
      suggestions: 'Data structure is compatible with TOON format.'
    };
  }
}