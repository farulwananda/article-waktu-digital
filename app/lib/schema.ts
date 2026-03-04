import { z } from 'zod';
import { AI_PROVIDERS, AVAILABLE_MODELS } from './ai/config';

/**
 * Schema untuk AI Provider dan Model
 */
export const AIProviderSchema = z.enum(['gemini', 'openai', 'deepseek']);
export type AIProvider = z.infer<typeof AIProviderSchema>;

/**
 * Schema untuk Outline Item (H2 dengan H3 dan key points)
 */
export const OutlineItemSchema = z.object({
  h2: z.string().describe('Heading level 2'),
  h3: z.array(z.string()).describe('Sub-headings level 3').optional().default([]),
  key_points: z.array(z.string()).describe('Poin-poin penting untuk section ini').optional().default([]),
});

/**
 * Schema untuk SEO + Outline Response
 */
export const SeoOutlineSchema = z.object({
  seo_title: z.string().max(60, 'SEO title must be max 60 characters'),
  meta_description: z.string().refine(
    (val) => val.length >= 150 && val.length <= 160,
    'Meta description must be 150-160 characters'
  ),
  meta_keywords: z.array(z.string()).min(8).max(15),
  outline: z.array(OutlineItemSchema).min(5).max(7),
});

export type SeoOutline = z.infer<typeof SeoOutlineSchema>;

/**
 * Schema untuk Article Response (markdown text)
 */
export const ArticleSchema = z.object({
  content: z.string(),
});

export type Article = z.infer<typeof ArticleSchema>;

/**
 * Schema untuk Paraphrase Response
 */
export const ParaphraseSchema = z.object({
  original: z.string(),
  paraphrased: z.string(),
});

export type Paraphrase = z.infer<typeof ParaphraseSchema>;

/**
 * Schema untuk Repeated Terms dalam Analysis
 */
export const RepeatedTermSchema = z.object({
  term: z.string(),
  count: z.number(),
});

/**
 * Schema untuk Action Item dalam Analysis
 */
export const ActionItemSchema = z.object({
  priority: z.enum(['high', 'medium', 'low']),
  issue: z.string(),
  how_to_fix: z.string(),
  example_fix: z.string().optional(),
});

/**
 * Schema untuk Readability Analysis
 */
export const ReadabilitySchema = z.object({
  score: z.number().min(0).max(100),
  notes: z.array(z.string()),
});

/**
 * Schema untuk Flow Analysis
 */
export const FlowSchema = z.object({
  score: z.number().min(0).max(100),
  notes: z.array(z.string()),
});

/**
 * Schema untuk Repetition Analysis
 */
export const RepetitionSchema = z.object({
  score: z.number().min(0).max(100),
  repeated_terms: z.array(RepeatedTermSchema),
  notes: z.array(z.string()),
});

/**
 * Schema untuk Tone Fit Analysis
 */
export const ToneFitSchema = z.object({
  score: z.number().min(0).max(100),
  notes: z.array(z.string()),
});

/**
 * Schema untuk Human Naturalness Analysis
 */
export const HumanNaturalnessSchema = z.object({
  score: z.number().min(0).max(100),
  notes: z.array(z.string()),
});

/**
 * Schema untuk Analysis Response
 */
export const AnalysisSchema = z.object({
  overall_score: z.number().min(0).max(100),
  readability: ReadabilitySchema,
  flow: FlowSchema,
  repetition: RepetitionSchema,
  tone_fit: ToneFitSchema,
  human_naturalness: HumanNaturalnessSchema,
  action_items: z.array(ActionItemSchema).min(8),
});

export type Analysis = z.infer<typeof AnalysisSchema>;
export type ActionItem = z.infer<typeof ActionItemSchema>;

/**
 * Schema untuk Humanize Response
 */
export const HumanizeSchema = z.object({
  original: z.string(),
  humanized: z.string(),
});

export type Humanize = z.infer<typeof HumanizeSchema>;

/**
 * Schema untuk Request Validation - SEO Outline
 */
export const SeoOutlineRequestSchema = z.object({
  topic: z.string().min(1, 'Topic is required'),
  audience: z.string().min(1, 'Audience is required'),
  tone: z.string().min(1, 'Tone is required'),
  wordCount: z.number().min(100).max(5000),
  mainKeyword: z.string().min(1, 'Main keyword is required'),
  secondaryKeywords: z.array(z.string()).min(1),
  provider: AIProviderSchema.optional(),
  model: z.string().optional(),
});

export type SeoOutlineRequest = z.infer<typeof SeoOutlineRequestSchema>;

/**
 * Schema untuk Request Validation - Article
 */
export const ArticleRequestSchema = z.object({
  outline: z.array(OutlineItemSchema),
  audience: z.string().min(1),
  tone: z.string().min(1),
  wordCount: z.number().min(100).max(5000),
  provider: AIProviderSchema.optional(),
  model: z.string().optional(),
});

export type ArticleRequest = z.infer<typeof ArticleRequestSchema>;

/**
 * Schema untuk Request Validation - Paraphrase
 */
export const ParaphraseRequestSchema = z.object({
  text: z.string().min(1, 'Text is required'),
  provider: AIProviderSchema.optional(),
  model: z.string().optional(),
});

export type ParaphraseRequest = z.infer<typeof ParaphraseRequestSchema>;

/**
 * Schema untuk Request Validation - Analyze
 */
export const AnalyzeRequestSchema = z.object({
  text: z.string().min(1, 'Text is required'),
  provider: AIProviderSchema.optional(),
  model: z.string().optional(),
});

export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;

/**
 * Schema untuk Request Validation - Humanize
 */
export const HumanizeRequestSchema = z.object({
  text: z.string().min(1, 'Text is required'),
  audience: z.string().min(1),
  tone: z.string().min(1),
  humanizeLevel: z.enum(['LIGHT', 'MEDIUM', 'HEAVY']),
  addNewFacts: z.boolean(),
  preserveTechnicalTerms: z.boolean(),
  actionItems: z.array(ActionItemSchema).optional(),
  provider: AIProviderSchema.optional(),
  model: z.string().optional(),
});

export type HumanizeRequest = z.infer<typeof HumanizeRequestSchema>;
