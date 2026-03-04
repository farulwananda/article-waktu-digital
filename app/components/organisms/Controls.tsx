'use client';

import React, { useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Zap } from 'lucide-react';

/**
 * Constants untuk humanize levels
 */
const HUMANIZE_LEVELS = [
  { value: 'LIGHT', label: 'Ringan' },
  { value: 'MEDIUM', label: 'Sedang' },
  { value: 'HEAVY', label: 'Berat' },
] as const;

export type HumanizeLevel = (typeof HUMANIZE_LEVELS)[number]['value'];

export interface ControlsProps {
  onGenerateOutline: () => void;
  onGenerateArticle: () => void;
  isLoading: boolean;
  hasOutline: boolean;
  hasArticle: boolean;
  humanizeLevel: HumanizeLevel;
  setHumanizeLevel: (level: HumanizeLevel) => void;
}

/**
 * Controls Component untuk action buttons
 * Optimized dengan React.memo dan useCallback
 */
const Controls = React.memo(function Controls({
  onGenerateOutline,
  onGenerateArticle,
  isLoading,
  hasOutline,
  hasArticle,
  humanizeLevel,
  setHumanizeLevel,
}: ControlsProps) {
  // Memoize handlers
  const handleHumanizeLevelChange = useCallback(
    (level: HumanizeLevel) => {
      setHumanizeLevel(level);
    },
    [setHumanizeLevel]
  );

  // Memoize button content untuk menghindari re-creation
  const outlineButtonContent = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <div className="h-5 w-5 rounded-full border-2 border-current border-t-transparent animate-spin" />
          Membuat Kerangka...
        </>
      );
    }
    if (hasOutline) {
      return (
        <>
          <Zap className="h-5 w-5" strokeWidth={2.5} />
          Buat Ulang Kerangka
        </>
      );
    }
    return (
      <>
        <Zap className="h-5 w-5" strokeWidth={2.5} />
        Buat Kerangka Artikel
      </>
    );
  }, [isLoading, hasOutline]);

  const articleButtonContent = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <div className="h-5 w-5 rounded-full border-2 border-current border-t-transparent animate-spin" />
          Menulis Artikel...
        </>
      );
    }
    if (hasArticle) {
      return (
        <>
          <Sparkles className="h-5 w-5" strokeWidth={2.5} />
          Tulis Ulang Artikel
        </>
      );
    }
    return (
      <>
        <Sparkles className="h-5 w-5" strokeWidth={2.5} />
        Tulis Artikel
      </>
    );
  }, [isLoading, hasArticle]);

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <Button
          onClick={onGenerateOutline}
          disabled={isLoading}
          variant={hasOutline ? 'outline' : 'default'}
          className="w-full h-14 text-lg"
          isLoading={isLoading && !hasOutline}
          loadingText="Membuat Kerangka..."
          aria-label={hasOutline ? 'Buat ulang kerangka artikel' : 'Buat kerangka artikel'}
        >
          {outlineButtonContent}
        </Button>

        <Button
          onClick={onGenerateArticle}
          disabled={isLoading || !hasOutline}
          variant={hasArticle ? 'outline' : 'default'}
          className="w-full h-14 text-lg"
          isLoading={isLoading && hasOutline}
          loadingText="Menulis Artikel..."
          aria-label={hasArticle ? 'Tulis ulang artikel' : 'Tulis artikel'}
          aria-disabled={!hasOutline}
        >
          {articleButtonContent}
        </Button>
      </div>

      {/* Humanize Level */}
      <div
        className="p-4 rounded-lg bg-secondary border-[2px] border-foreground space-y-3"
        style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
        role="group"
        aria-labelledby="humanize-label"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" strokeWidth={2.5} />
            <span id="humanize-label" className="text-sm font-['Kalam'] font-bold">
              Level Humanize
            </span>
          </div>
          <Badge variant="secondary" className="text-sm font-['Patrick_Hand']">
            {HUMANIZE_LEVELS.find((l) => l.value === humanizeLevel)?.label}
          </Badge>
        </div>

        <div className="flex gap-2" role="radiogroup" aria-labelledby="humanize-label">
          {HUMANIZE_LEVELS.map((level) => (
            <button
              key={level.value}
              onClick={() => handleHumanizeLevelChange(level.value)}
              type="button"
              role="radio"
              aria-checked={humanizeLevel === level.value}
              className={cn(
                "flex-1 h-10 rounded text-sm font-['Patrick_Hand'] font-medium transition-all border-[2px] border-foreground focus:outline-none focus:ring-2 focus:ring-[#2d5da1] focus:ring-opacity-50",
                humanizeLevel === level.value
                  ? 'bg-foreground text-background shadow-hand-sm'
                  : 'bg-white text-foreground hover:bg-secondary'
              )}
              style={{
                borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px',
              }}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

// Helper untuk class names
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export default Controls;
