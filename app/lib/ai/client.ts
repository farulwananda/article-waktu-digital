import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';
import type { AIProvider } from './config';
import { getDefaultModel, isProviderEnabled, getApiKey } from './config';

/**
 * Unified AI Client Interface
 */
export interface AIClient {
  generateContent(
    prompt: string,
    options?: {
      temperature?: number;
      maxOutputTokens?: number;
    }
  ): Promise<string>;
  generateJson<T>(
    prompt: string,
    schema: import('zod').ZodSchema<T>
  ): Promise<T>;
}

/**
 * Gemini Client Implementation
 */
class GeminiClient implements AIClient {
  private model: ReturnType<GoogleGenerativeAI['getGenerativeModel']>;

  constructor(modelName: string) {
    const apiKey = getApiKey('gemini');
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = genAI.getGenerativeModel({ model: modelName });
  }

  async generateContent(
    prompt: string,
    options?: { temperature?: number; maxOutputTokens?: number }
  ): Promise<string> {
    const result = await this.model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options?.temperature ?? 0.7,
        maxOutputTokens: options?.maxOutputTokens ?? 4096,
      },
    });
    const response = await result.response;
    return response.text();
  }

  async generateJson<T>(
    prompt: string,
    schema: import('zod').ZodSchema<T>
  ): Promise<T> {
    const text = await this.generateContent(prompt, {
      temperature: 0.3,
      maxOutputTokens: 4096,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : text;

    try {
      const parsed = JSON.parse(jsonString);
      return schema.parse(parsed);
    } catch (error) {
      console.error('Failed to parse or validate JSON:', error);
      console.error('Raw response:', jsonString);
      throw new Error('Invalid JSON response from AI');
    }
  }
}

/**
 * OpenAI Client Implementation
 */
class OpenAIClient implements AIClient {
  private client: OpenAI;
  private modelName: string;

  constructor(modelName: string) {
    const apiKey = getApiKey('openai');
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured');
    }
    this.client = new OpenAI({ apiKey });
    this.modelName = modelName;
  }

  async generateContent(
    prompt: string,
    options?: { temperature?: number; maxOutputTokens?: number }
  ): Promise<string> {
    const completion = await this.client.chat.completions.create({
      model: this.modelName,
      messages: [{ role: 'user', content: prompt }],
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxOutputTokens ?? 4096,
    });

    return completion.choices[0]?.message?.content || '';
  }

  async generateJson<T>(
    prompt: string,
    schema: import('zod').ZodSchema<T>
  ): Promise<T> {
    const text = await this.generateContent(prompt, {
      temperature: 0.3,
      maxOutputTokens: 4096,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : text;

    try {
      const parsed = JSON.parse(jsonString);
      return schema.parse(parsed);
    } catch (error) {
      console.error('Failed to parse or validate JSON:', error);
      console.error('Raw response:', jsonString);
      throw new Error('Invalid JSON response from AI');
    }
  }
}

/**
 * DeepSeek Client Implementation (OpenAI-compatible API)
 */
class DeepSeekClient implements AIClient {
  private client: OpenAI;
  private modelName: string;

  constructor(modelName: string) {
    const apiKey = getApiKey('deepseek');
    if (!apiKey) {
      throw new Error('DEEPSEEK_API_KEY is not configured');
    }
    // DeepSeek uses OpenAI-compatible API
    this.client = new OpenAI({
      apiKey,
      baseURL: 'https://api.deepseek.com/v1',
    });
    this.modelName = modelName;
  }

  async generateContent(
    prompt: string,
    options?: { temperature?: number; maxOutputTokens?: number }
  ): Promise<string> {
    const completion = await this.client.chat.completions.create({
      model: this.modelName,
      messages: [{ role: 'user', content: prompt }],
      temperature: options?.temperature ?? 0.7,
      max_tokens: options?.maxOutputTokens ?? 4096,
    });

    return completion.choices[0]?.message?.content || '';
  }

  async generateJson<T>(
    prompt: string,
    schema: import('zod').ZodSchema<T>
  ): Promise<T> {
    const text = await this.generateContent(prompt, {
      temperature: 0.3,
      maxOutputTokens: 4096,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonString = jsonMatch ? jsonMatch[0] : text;

    try {
      const parsed = JSON.parse(jsonString);
      return schema.parse(parsed);
    } catch (error) {
      console.error('Failed to parse or validate JSON:', error);
      console.error('Raw response:', jsonString);
      throw new Error('Invalid JSON response from AI');
    }
  }
}

/**
 * Factory function to create AI client based on provider
 */
export function createAIClient(
  provider: AIProvider,
  modelName?: string
): AIClient {
  const model = modelName || getDefaultModel(provider);

  switch (provider) {
    case 'gemini':
      return new GeminiClient(model);
    case 'openai':
      return new OpenAIClient(model);
    case 'deepseek':
      return new DeepSeekClient(model);
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}

/**
 * Get available providers (only those with API keys configured)
 */
export function getAvailableProviders(): { provider: AIProvider; enabled: boolean }[] {
  return [
    { provider: 'gemini', enabled: isProviderEnabled('gemini') },
    { provider: 'openai', enabled: isProviderEnabled('openai') },
    { provider: 'deepseek', enabled: isProviderEnabled('deepseek') },
  ];
}
