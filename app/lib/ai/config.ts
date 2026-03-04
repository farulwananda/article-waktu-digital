/**
 * AI Provider and Model Configuration
 * Uses centralized environment configuration
 */

import { envConfig } from '../env';

export type AIProvider = 'gemini' | 'openai' | 'deepseek';

export const AI_PROVIDERS = {
  GEMINI: 'gemini' as AIProvider,
  OPENAI: 'openai' as AIProvider,
  DEEPSEEK: 'deepseek' as AIProvider,
} as const;

/**
 * Available models for each provider
 */
export const AVAILABLE_MODELS = {
  gemini: [
    { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash (Fast)' },
    { value: 'gemini-2.0-flash-lite', label: 'Gemini 2.0 Flash Lite (Lightweight)' },
    { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro (Smart)' },
    { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash (Balanced)' },
  ],
  openai: [
    { value: 'gpt-4o', label: 'GPT-4o (Most Capable)' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast & Efficient)' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (Legacy)' },
  ],
  deepseek: [
    { value: 'deepseek-chat', label: 'DeepSeek Chat' },
    { value: 'deepseek-coder', label: 'DeepSeek Coder' },
  ],
} as const;

/**
 * Get default model for a provider
 */
export function getDefaultModel(provider: AIProvider): string {
  return envConfig.getDefaultModel(provider);
}

/**
 * Get default provider from environment
 */
export function getDefaultProvider(): AIProvider {
  return envConfig.aiProvider;
}

/**
 * Check if a provider is enabled (has API key configured)
 */
export function isProviderEnabled(provider: AIProvider): boolean {
  return envConfig.isProviderEnabled(provider);
}

/**
 * Get all enabled providers
 */
export function getEnabledProviders(): AIProvider[] {
  return (['gemini', 'openai', 'deepseek'] as AIProvider[]).filter(isProviderEnabled);
}

/**
 * Get API key for a provider
 */
export function getApiKey(provider: AIProvider): string | undefined {
  switch (provider) {
    case 'gemini':
      return envConfig.geminiApiKey;
    case 'openai':
      return envConfig.openaiApiKey;
    case 'deepseek':
      return envConfig.deepseekApiKey;
    default:
      return undefined;
  }
}
