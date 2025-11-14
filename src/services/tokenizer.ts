import { encode } from 'gpt-tokenizer';
import { fromPreTrained } from '@lenml/tokenizer-claude';
import type { SupportedModel, TokenCountResult } from '@/types';

export class TokenizerService {
  /**
   * Count tokens for a given text using the specified model
   */
  static async countTokens(text: string, model: SupportedModel): Promise<TokenCountResult> {
    try {
      switch (model) {
        case 'gpt-4':
        case 'gpt-4o':
        case 'gpt-3.5-turbo':
          return this.countGPTTokens(text, model);
        case 'claude-3':
        case 'claude-3.5':
          return this.countClaudeTokens(text, model);
        default:
          return {
            count: 0,
            model,
            error: `Unsupported model: ${model}`
          };
      }
    } catch (error) {
      return {
        count: 0,
        model,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Count tokens for GPT models using gpt-tokenizer
   */
  private static countGPTTokens(text: string, model: SupportedModel): TokenCountResult {
    try {
      const tokens = encode(text);
      return {
        count: tokens.length,
        model
      };
    } catch (error) {
      return {
        count: 0,
        model,
        error: error instanceof Error ? error.message : 'Failed to count GPT tokens'
      };
    }
  }

  /**
   * Count tokens for Claude models using browser-compatible tokenizer
   */
  private static countClaudeTokens(text: string, model: SupportedModel): TokenCountResult {
    try {
      const tokenizer = fromPreTrained();
      const tokens = tokenizer.encode(text);
      return {
        count: tokens.length,
        model
      };
    } catch (error) {
      // Fallback to estimation if tokenizer fails
      const estimatedCount = Math.ceil(text.length / 4); // Rough estimate: 4 characters per token
      return {
        count: estimatedCount,
        model,
        error: `Claude tokenizer failed, using estimation: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Count tokens for multiple models simultaneously
   */
  static async countTokensMultiModel(text: string, models: SupportedModel[]): Promise<TokenCountResult[]> {
    const results = await Promise.all(
      models.map(model => this.countTokens(text, model))
    );
    return results;
  }
}