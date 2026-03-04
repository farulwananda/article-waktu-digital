/**
 * Application Constants
 * Centralized configuration untuk maintainability
 */

/**
 * API Configuration
 */
export const API_CONFIG = {
  TIMEOUT: 60000,
  RETRY_COUNT: 2,
  RETRY_DELAY: 1000,
  BASE_URL: '/api',
} as const;

/**
 * Form Configuration
 */
export const FORM_CONFIG = {
  MIN_TOPIC_LENGTH: 10,
  MIN_WORD_COUNT: 500,
  MAX_WORD_COUNT: 5000,
  MIN_SECONDARY_KEYWORDS: 2,
  MAX_SECONDARY_KEYWORDS: 10,
  SEO_TITLE_MAX_LENGTH: 60,
  META_DESCRIPTION_MIN_LENGTH: 150,
  META_DESCRIPTION_MAX_LENGTH: 160,
} as const;

/**
 * Word Count Options
 */
export const WORD_COUNT_OPTIONS = [500, 800, 1200] as const;

/**
 * Audience Options
 */
export const AUDIENCE_OPTIONS = [
  'umum',
  'pelajar',
  'profesional',
  'pengusaha',
  'orang tua',
] as const;

/**
 * Tone Options
 */
export const TONE_OPTIONS = [
  'profesional',
  'kasual',
  'formal',
  'akademis',
  'bersahabat',
  'persuasif',
] as const;

/**
 * Humanize Levels
 */
export const HUMANIZE_LEVELS = ['LIGHT', 'MEDIUM', 'HEAVY'] as const;

/**
 * Loading Actions
 */
export const LOADING_ACTIONS = [
  'outline',
  'article',
  'paraphrase',
  'analyze',
  'humanize',
] as const;

/**
 * Error Messages
 */
export const ERROR_MESSAGES = {
  REQUIRED: 'Wajib diisi',
  MIN_LENGTH: (min: number) => `Minimal ${min} karakter`,
  MAX_LENGTH: (max: number) => `Maksimal ${max} karakter`,
  MIN_KEYWORDS: (min: number) => `Minimal ${min} kata kunci`,
  NETWORK_ERROR: 'Terjadi kesalahan jaringan. Silakan coba lagi.',
  UNKNOWN_ERROR: 'Terjadi kesalahan yang tidak diharapkan.',
} as const;

/**
 * Success Messages
 */
export const SUCCESS_MESSAGES = {
  COPIED: 'Berhasil disalin',
  GENERATED: 'Berhasil dibuat',
  UPDATED: 'Berhasil diperbarui',
} as const;

/**
 * Accessibility
 */
export const ARIA_LABELS = {
  CLOSE: 'Tutup',
  COPY: 'Salin',
  EDIT: 'Edit',
  DELETE: 'Hapus',
  SAVE: 'Simpan',
  CANCEL: 'Batal',
  CONFIRM: 'Konfirmasi',
} as const;

/**
 * Local Storage Keys
 */
export const STORAGE_KEYS = {
  THEME: 'theme',
  PREFERENCES: 'preferences',
  DRAFT: 'draft',
} as const;

/**
 * Analytics Events (untuk tracking di masa depan)
 */
export const ANALYTICS_EVENTS = {
  OUTLINE_GENERATED: 'outline_generated',
  ARTICLE_GENERATED: 'article_generated',
  ARTICLE_PARAPHRASED: 'article_paraphrased',
  ARTICLE_ANALYZED: 'article_analyzed',
  ARTICLE_HUMANIZED: 'article_humanized',
  ARTICLE_COPIED: 'article_copied',
} as const;
