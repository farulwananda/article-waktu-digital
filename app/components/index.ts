/**
 * Components Export Index
 * Organized by Atomic Design principles
 */

// UI Components (shadcn) - Import directly from ./ui/* when needed
// export * from './ui'; // Commented out - import directly instead

// Atoms - Basic building blocks
export { ThemeToggle } from './atoms/ThemeToggle';
export { ErrorBoundary } from './atoms/ErrorBoundary';

// Molecules - Combinations of atoms
export { ToastProvider, useToast } from './molecules/ToastProvider';
export { ThemeProvider, useTheme } from './molecules/ThemeProvider';
export { default as AuthProvider } from './molecules/AuthProvider';

// Organisms - Complex components
export { default as AiProviderSelector } from './organisms/AiProviderSelector';
export { default as AnalyzerPanel } from './organisms/AnalyzerPanel';
export { default as ArticleEditor } from './organisms/ArticleEditor';
export { default as Controls } from './organisms/Controls';
export { default as FormInput } from './organisms/FormInput';
export { default as SeoPanel } from './organisms/SeoPanel';
export { default as UserMenu } from './organisms/UserMenu';

// Pricing Section
export { PricingSection } from './PricingSection';
