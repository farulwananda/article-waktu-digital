'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { AVAILABLE_MODELS, AIProvider, getEnabledProviders, getDefaultProvider, getDefaultModel } from '@/lib/ai/config';
import { Lock } from 'lucide-react';

interface ProviderModel {
  value: string;
  label: string;
  readonly?: boolean;
}

interface AiProviderSelectorProps {
  selectedProvider: AIProvider;
  selectedModel: string;
  onProviderChange: (provider: AIProvider) => void;
  onModelChange: (model: string) => void;
  className?: string;
}

/**
 * AI Provider and Model Selector Component
 * Allows users to select AI provider and model from UI
 */
export default function AiProviderSelector({
  selectedProvider,
  selectedModel,
  onProviderChange,
  onModelChange,
  className,
}: AiProviderSelectorProps) {
  // Get enabled providers (with valid API keys)
  const enabledProviders = getEnabledProviders();
  
  // All providers list with metadata
  const allProviders = [
    { value: 'gemini' as AIProvider, label: 'Gemini' },
    { value: 'openai' as AIProvider, label: 'OpenAI' },
    { value: 'deepseek' as AIProvider, label: 'DeepSeek' },
  ];

  const handleProviderChange = (provider: AIProvider) => {
    const defaultModel = getDefaultModel(provider);
    onProviderChange(provider);
    onModelChange(defaultModel);
  };

  const currentModels: readonly ProviderModel[] = AVAILABLE_MODELS[selectedProvider] || [];

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">AI Provider</span>
        {enabledProviders.length === 0 && (
          <span className="text-xs text-destructive flex items-center gap-1">
            <Lock className="w-3 h-3" />
            No API Keys Configured
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Provider Selection */}
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">Provider</label>
          <Select
            value={selectedProvider}
            onValueChange={handleProviderChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select provider" />
            </SelectTrigger>
            <SelectContent>
              {allProviders.map((provider) => {
                const isEnabled = enabledProviders.includes(provider.value);
                return (
                  <SelectItem
                    key={provider.value}
                    value={provider.value}
                    disabled={!isEnabled}
                    className="flex items-center justify-between"
                  >
                    <span className="flex-1">{provider.label}</span>
                    {!isEnabled && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Not Configured
                      </span>
                    )}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          {enabledProviders.length === 0 && (
            <p className="text-xs text-destructive">
              Configure API keys in .env.local to enable providers
            </p>
          )}
        </div>

        {/* Model Selection */}
        <div className="space-y-2">
          <label className="text-xs text-muted-foreground">Model</label>
          <Select
            value={selectedModel}
            onValueChange={onModelChange}
            disabled={currentModels.length === 0}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              {currentModels.map((model) => (
                <SelectItem key={model.value} value={model.value}>
                  {model.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
