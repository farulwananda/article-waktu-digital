/**
 * Environment Configuration
 * Centralized environment variables with validation
 * 
 * Note: Only server-side code should access sensitive env vars.
 * Client components can only access NEXT_PUBLIC_* variables.
 */

import { z } from 'zod';

// Environment schema validation - more lenient for development
const envSchema = z.object({
  // Database (server-side only)
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required").optional().default(''),

  // Authentication (server-side only)
  AUTH_SECRET: z.string().min(1, "AUTH_SECRET is required").optional().default('dev-secret'),
  AUTH_URL: z.string().url().default("http://localhost:3000"),

  // AI Providers (server-side only)
  GEMINI_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  DEEPSEEK_API_KEY: z.string().optional(),
  DEFAULT_AI_PROVIDER: z.enum(['gemini', 'openai', 'deepseek']).default('gemini'),
  DEFAULT_GEMINI_MODEL: z.string().default('gemini-2.0-flash'),
  DEFAULT_OPENAI_MODEL: z.string().default('gpt-4o-mini'),
  DEFAULT_DEEPSEEK_MODEL: z.string().default('deepseek-chat'),

  // Midtrans (server-side only)
  MIDTRANS_SERVER_KEY: z.string().optional(),
  MIDTRANS_CLIENT_KEY: z.string().optional(),
  MIDTRANS_IS_PRODUCTION: z.string().transform(v => v === 'true').default(false),

  // Application
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});

export type Env = z.infer<typeof envSchema>;

class EnvConfig {
  private static instance: EnvConfig;
  private validatedEnv: Env | null = null;
  private hasValidated: boolean = false;

  private constructor() {}

  static getInstance(): EnvConfig {
    if (!EnvConfig.instance) {
      EnvConfig.instance = new EnvConfig();
    }
    return EnvConfig.instance;
  }

  get(): Env {
    if (!this.hasValidated) {
      const result = envSchema.safeParse(process.env);

      if (!result.success) {
        // In development, use defaults and warn
        if (process.env.NODE_ENV !== 'production') {
          console.warn('⚠️  Environment validation warnings (using defaults):');
          console.warn(result.error.format());
          this.validatedEnv = envSchema.parse({
            ...process.env,
            AUTH_SECRET: process.env.AUTH_SECRET || 'dev-secret-for-development-only',
          });
        } else {
          // In production, fail hard
          console.error('❌ Environment validation failed:');
          console.error(result.error.format());
          throw new Error('Invalid environment configuration');
        }
      } else {
        this.validatedEnv = result.data;
      }

      this.hasValidated = true;
    }

    return this.validatedEnv!;
  }

  // Convenience getters
  get databaseUrl(): string {
    return this.get().DATABASE_URL;
  }

  get authSecret(): string {
    return this.get().AUTH_SECRET;
  }

  get authUrl(): string {
    return this.get().AUTH_URL;
  }

  get aiProvider(): Env['DEFAULT_AI_PROVIDER'] {
    return this.get().DEFAULT_AI_PROVIDER;
  }

  get geminiApiKey(): string | undefined {
    return this.get().GEMINI_API_KEY;
  }

  get openaiApiKey(): string | undefined {
    return this.get().OPENAI_API_KEY;
  }

  get deepseekApiKey(): string | undefined {
    return this.get().DEEPSEEK_API_KEY;
  }

  get midtransServerKey(): string | undefined {
    return this.get().MIDTRANS_SERVER_KEY;
  }

  get midtransClientKey(): string | undefined {
    return this.get().MIDTRANS_CLIENT_KEY;
  }

  get isMidtransProduction(): boolean {
    return this.get().MIDTRANS_IS_PRODUCTION;
  }

  get nodeEnv(): Env['NODE_ENV'] {
    return this.get().NODE_ENV;
  }

  get isProduction(): boolean {
    return this.nodeEnv === 'production';
  }

  get isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  // Helper methods
  isProviderEnabled(provider: 'gemini' | 'openai' | 'deepseek'): boolean {
    const env = this.get();
    const keyMap = {
      gemini: env.GEMINI_API_KEY,
      openai: env.OPENAI_API_KEY,
      deepseek: env.DEEPSEEK_API_KEY,
    };
    const key = keyMap[provider];
    return !!key && key !== `your_${provider}_api_key_here` && key !== 'dev-secret-for-development-only';
  }

  getDefaultModel(provider: 'gemini' | 'openai' | 'deepseek'): string {
    const env = this.get();
    const modelMap = {
      gemini: env.DEFAULT_GEMINI_MODEL,
      openai: env.DEFAULT_OPENAI_MODEL,
      deepseek: env.DEFAULT_DEEPSEEK_MODEL,
    };
    return modelMap[provider];
  }
}

// Export singleton instance
export const envConfig = EnvConfig.getInstance();

// Export validated env for direct access (lazy evaluation)
export const env = envConfig.get();
