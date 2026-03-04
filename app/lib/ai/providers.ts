/**
 * AI Provider Database Configuration
 * Manages AI provider settings from database
 */

import { prisma } from '../prisma';
import { ai_provider_config, ai_provider_name, ai_model } from '@prisma/client';

export type AIProvider = 'gemini' | 'openai' | 'deepseek';

export interface ProviderConfig {
  provider: AIProvider;
  name: string;
  isEnabled: boolean;
  apiKey?: string;
  primaryModel?: string;
  availableModels: { value: string; label: string; is_active: boolean; is_primary: boolean }[];
}

export interface AiModel {
  value: string;
  label: string;
  is_active: boolean;
  is_primary: boolean;
}

const PROVIDER_NAMES: Record<AIProvider, string> = {
  gemini: 'Gemini',
  openai: 'OpenAI',
  deepseek: 'DeepSeek',
};

const PRISMA_TO_PROVIDER: Record<ai_provider_name, AIProvider> = {
  GEMINI: 'gemini',
  OPENAI: 'openai',
  DEEPSEEK: 'deepseek',
};

const PROVIDER_TO_PRISMA: Record<AIProvider, ai_provider_name> = {
  gemini: 'GEMINI',
  openai: 'OPENAI',
  deepseek: 'DEEPSEEK',
};

// Default models fallback (if database is empty)
const DEFAULT_MODELS: Record<AIProvider, { value: string; label: string }[]> = {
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
};

/**
 * Get all AI providers (enabled & disabled)
 */
export async function getAllProviders(): Promise<ProviderConfig[]> {
  try {
    const configs = await prisma.ai_provider_config.findMany({
      orderBy: { provider: 'asc' },
      include: {
        models: {
          orderBy: { name: 'asc' },
        },
      },
    });

    const allProviders: AIProvider[] = ['gemini', 'openai', 'deepseek'];

    return allProviders.map((provider) => {
      const dbConfig = configs.find(
        (c: any) => PRISMA_TO_PROVIDER[c.provider as ai_provider_name] === provider
      );

      const models = dbConfig?.models || [];
      const availableModels = models.length > 0
        ? models.map((m) => ({
            value: m.name,
            label: m.label,
            is_active: m.is_active,
            is_primary: m.is_primary,
          }))
        : DEFAULT_MODELS[provider].map((m, i) => ({ ...m, is_active: true, is_primary: i === 0 }));

      const primaryModel = availableModels.find((m) => m.is_primary)?.value;

      return {
        provider,
        name: PROVIDER_NAMES[provider],
        isEnabled: dbConfig?.is_enabled ?? false,
        apiKey: dbConfig?.api_key ?? undefined,
        primaryModel,
        availableModels,
      };
    });
  } catch (error) {
    console.error('Error fetching AI providers:', error);
    // Fallback to environment-based config
    return getFallbackProviders();
  }
}

/**
 * Get enabled AI providers only
 */
export async function getEnabledProviders(): Promise<ProviderConfig[]> {
  const allProviders = await getAllProviders();
  return allProviders.filter((p) => p.isEnabled);
}

/**
 * Get single provider config
 */
export async function getProviderConfig(provider: AIProvider): Promise<ProviderConfig | null> {
  try {
    const config = await prisma.ai_provider_config.findUnique({
      where: { provider: PROVIDER_TO_PRISMA[provider] },
    });

    if (!config) {
      return null;
    }

    return {
      provider,
      name: PROVIDER_NAMES[provider],
      isEnabled: config.is_enabled,
      apiKey: config.api_key ?? undefined,
      primaryModel: undefined,
      availableModels: DEFAULT_MODELS[provider].map((m, i) => ({ ...m, is_active: true, is_primary: i === 0 })),
    };
  } catch (error) {
    console.error(`Error fetching provider ${provider}:`, error);
    return null;
  }
}

/**
 * Update provider configuration
 */
export async function updateProviderConfig(
  provider: AIProvider,
  data: {
    apiKey?: string;
    isEnabled?: boolean;
    primaryModelName?: string; // Name of the model to set as primary
  }
): Promise<ProviderConfig> {
  const prismaProvider = PROVIDER_TO_PRISMA[provider];

  // If setting a primary model, first unset all primary models for this provider
  if (data.primaryModelName) {
    await prisma.ai_model.updateMany({
      where: { provider: prismaProvider, is_primary: true },
      data: { is_primary: false },
    });

    // Then set the new primary model
    await prisma.ai_model.update({
      where: {
        provider_name: {
          provider: prismaProvider,
          name: data.primaryModelName,
        },
      },
      data: { is_primary: true },
    });
  }

  const config = await prisma.ai_provider_config.upsert({
    where: { provider: prismaProvider },
    update: {
      ...(data.apiKey !== undefined && { api_key: data.apiKey }),
      ...(data.isEnabled !== undefined && { is_enabled: data.isEnabled }),
    },
    create: {
      provider: prismaProvider,
      api_key: data.apiKey ?? null,
      is_enabled: data.isEnabled ?? false,
    },
  });

  // Fetch models from database
  const models = await prisma.ai_model.findMany({
    where: { provider: prismaProvider },
  });

  const availableModels = models.length > 0
    ? models.map((m) => ({ value: m.name, label: m.label, is_active: m.is_active, is_primary: m.is_primary }))
    : DEFAULT_MODELS[provider].map((m) => ({ ...m, is_active: true, is_primary: false }));

  const primaryModel = availableModels.find((m) => m.is_primary)?.value;

  return {
    provider,
    name: PROVIDER_NAMES[provider],
    isEnabled: config.is_enabled,
    apiKey: config.api_key ?? undefined,
    primaryModel,
    availableModels,
  };
}

/**
 * Initialize default provider configs (run on app startup)
 */
export async function initializeProviderConfigs(): Promise<void> {
  try {
    const providers: AIProvider[] = ['gemini', 'openai', 'deepseek'];

    for (const provider of providers) {
      const existing = await prisma.ai_provider_config.findUnique({
        where: { provider: PROVIDER_TO_PRISMA[provider] },
        include: { models: true },
      });

      if (!existing) {
        await prisma.ai_provider_config.create({
          data: {
            provider: PROVIDER_TO_PRISMA[provider],
            api_key: null,
            is_enabled: false,
            models: {
              create: DEFAULT_MODELS[provider].map((m, index) => ({
                name: m.value,
                label: m.label,
                is_active: true,
                is_primary: index === 0, // First model is primary
              })),
            },
          },
        });
      } else if (existing.models.length === 0) {
        // Add default models if none exist
        await Promise.all(
          DEFAULT_MODELS[provider].map((m, index) =>
            prisma.ai_model.create({
              data: {
                provider: PROVIDER_TO_PRISMA[provider],
                name: m.value,
                label: m.label,
                is_active: true,
                is_primary: index === 0,
              },
            })
          )
        );
      }
    }
  } catch (error) {
    console.error('Error initializing provider configs:', error);
  }
}

/**
 * Add new model to provider
 */
export async function addModel(
  provider: AIProvider,
  data: { name: string; label: string; is_active?: boolean; is_primary?: boolean }
): Promise<AiModel> {
  const prismaProvider = PROVIDER_TO_PRISMA[provider];

  // If this is set as primary, unset other primary models
  if (data.is_primary) {
    await prisma.ai_model.updateMany({
      where: { provider: prismaProvider, is_primary: true },
      data: { is_primary: false },
    });
  }

  const model = await prisma.ai_model.create({
    data: {
      provider: prismaProvider,
      name: data.name,
      label: data.label,
      is_active: data.is_active ?? true,
      is_primary: data.is_primary ?? false,
    },
  });

  return {
    value: model.name,
    label: model.label,
    is_active: model.is_active,
    is_primary: model.is_primary,
  };
}

/**
 * Update model
 */
export async function updateModel(
  provider: AIProvider,
  modelName: string,
  data: { label?: string; is_active?: boolean; is_primary?: boolean }
): Promise<AiModel> {
  const prismaProvider = PROVIDER_TO_PRISMA[provider];

  // If setting as primary, unset other primary models
  if (data.is_primary) {
    await prisma.ai_model.updateMany({
      where: { provider: prismaProvider, is_primary: true },
      data: { is_primary: false },
    });
  }

  const model = await prisma.ai_model.update({
    where: {
      provider_name: {
        provider: prismaProvider,
        name: modelName,
      },
    },
    data: {
      ...(data.label !== undefined && { label: data.label }),
      ...(data.is_active !== undefined && { is_active: data.is_active }),
      ...(data.is_primary !== undefined && { is_primary: data.is_primary }),
    },
  });

  return {
    value: model.name,
    label: model.label,
    is_active: model.is_active,
    is_primary: model.is_primary,
  };
}

/**
 * Delete model
 */
export async function deleteModel(
  provider: AIProvider,
  modelName: string
): Promise<void> {
  await prisma.ai_model.delete({
    where: {
      provider_name: {
        provider: PROVIDER_TO_PRISMA[provider],
        name: modelName,
      },
    },
  });
}

/**
 * Fallback to environment-based configuration (for backward compatibility)
 */
function getFallbackProviders(): ProviderConfig[] {
  const envConfig = {
    gemini: process.env.GEMINI_API_KEY,
    openai: process.env.OPENAI_API_KEY,
    deepseek: process.env.DEEPSEEK_API_KEY,
  };

  return (['gemini', 'openai', 'deepseek'] as AIProvider[]).map((provider, index) => ({
    provider,
    name: PROVIDER_NAMES[provider],
    isEnabled: !!envConfig[provider],
    primaryModel: DEFAULT_MODELS[provider][0].value,
    availableModels: DEFAULT_MODELS[provider].map((m, i) => ({
      ...m,
      is_active: true,
      is_primary: i === 0
    })),
  }));
}
