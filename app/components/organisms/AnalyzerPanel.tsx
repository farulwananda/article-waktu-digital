'use client';

import React, { useMemo, useCallback } from 'react';
import { Analysis } from '@/lib/schema';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { X, TrendingUp, BookOpen, Waves, Repeat, Target, Smile, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

export interface AnalyzerPanelProps {
  analysis: Analysis | null;
  onClose: () => void;
  isLoading?: boolean;
}

/**
 * AnalyzerPanel Component untuk menampilkan analisis AI
 * Dengan proper types, accessibility, dan performance optimization
 */
const AnalyzerPanel = React.memo(function AnalyzerPanel({
  analysis,
  onClose,
  isLoading = false,
}: AnalyzerPanelProps) {
  // Memoize handlers
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (analysis) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [analysis, handleClose]);

  // Loading state
  if (isLoading) {
    return (
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        role="dialog"
        aria-modal="true"
        aria-busy="true"
        aria-label="Menganalisis tulisan"
      >
        <Card className="w-full max-w-lg border-[2px] border-foreground bg-white">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
              <span className="text-sm font-['Patrick_Hand'] font-bold">
                Menganalisis tulisan...
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 animate-pulse">
              <div className="h-3 bg-secondary rounded w-3/4" />
              <div className="h-3 bg-secondary rounded w-1/2" />
              <div className="h-3 bg-secondary rounded w-5/6" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analyzer-title"
    >
      <div className="w-full max-w-4xl my-8 max-h-[90vh] overflow-y-auto">
        <Card className="border-[2px] border-foreground bg-white">
          <CardHeader className="border-b-[2px] border-foreground sticky top-0 bg-white z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" strokeWidth={2.5} />
                <span id="analyzer-title" className="text-sm font-['Patrick_Hand'] font-bold">
                  Analisis Tulisan
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0"
                onClick={handleClose}
                aria-label="Tutup panel analisis"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-4 space-y-6">
            {/* Overall Score */}
            <ScoreSection analysis={analysis} />

            {/* Category Scores */}
            <CategoryScores analysis={analysis} />

            <Separator />

            {/* Repeated Terms */}
            {analysis.repetition.repeated_terms.length > 0 && (
              <RepeatedTermsSection terms={analysis.repetition.repeated_terms} />
            )}

            <Separator />

            {/* Action Items */}
            <ActionItemsSection items={analysis.action_items} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
});

/**
 * Score Section Component
 */
function ScoreSection({ analysis }: { analysis: Analysis }) {
  const scoreColor = useMemo(() => {
    if (analysis.overall_score >= 80) return 'text-green-600';
    if (analysis.overall_score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  }, [analysis.overall_score]);

  return (
    <div
      className="p-4 rounded-lg bg-secondary border-[2px] border-foreground"
      style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-wider font-['Kalam']">
          Skor Keseluruhan
        </span>
        <span className={cn('text-2xl font-["Kalam"] font-bold', scoreColor)}>
          {analysis.overall_score}
        </span>
      </div>
      <Progress value={analysis.overall_score} className="h-3" />
    </div>
  );
}

/**
 * Category Scores Component
 */
function CategoryScores({ analysis }: { analysis: Analysis }) {
  const scores = useMemo(
    () => [
      { icon: BookOpen, label: 'Keterbacaan', score: analysis.readability.score },
      { icon: Waves, label: 'Alur', score: analysis.flow.score },
      { icon: Repeat, label: 'Repetisi', score: analysis.repetition.score },
      { icon: Target, label: 'Nada', score: analysis.tone_fit.score },
      { icon: Smile, label: 'Natural', score: analysis.human_naturalness.score },
    ],
    [analysis]
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {scores.map((item) => (
        <ScoreCard key={item.label} {...item} />
      ))}
    </div>
  );
}

/**
 * Score Card Component
 */
function ScoreCard({
  icon: Icon,
  label,
  score,
}: {
  icon: React.ElementType;
  label: string;
  score: number;
}) {
  const scoreColor = useMemo(() => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  }, [score]);

  return (
    <div
      className="p-4 rounded-lg bg-secondary border-[2px] border-foreground/30 text-center"
      style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
    >
      <Icon className={cn('h-6 w-6 mx-auto mb-2', scoreColor)} strokeWidth={2.5} />
      <p className="text-xs text-muted-foreground mb-1 font-['Patrick_Hand']">
        {label}
      </p>
      <p className={cn('text-2xl font-["Kalam"] font-bold', scoreColor)}>
        {score}
      </p>
    </div>
  );
}

/**
 * Repeated Terms Section
 */
function RepeatedTermsSection({ terms }: { terms: { term: string; count: number }[] }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-['Kalam']">
        <Repeat className="h-4 w-4" strokeWidth={2.5} />
        Istilah yang Diulang
      </div>
      <div className="flex flex-wrap gap-2">
        {terms.map((term, i) => (
          <Badge key={i} variant="secondary" className="text-sm font-['Patrick_Hand']">
            {term.term}
            <span className="ml-1">({term.count})</span>
          </Badge>
        ))}
      </div>
    </div>
  );
}

/**
 * Action Items Section
 */
function ActionItemsSection({ items }: { items: Analysis['action_items'] }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-['Kalam']">
        <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        Yang Perlu Diperbaiki ({items.length})
      </div>
      <ScrollArea className="h-64">
        <div className="space-y-3">
          {items.map((item, index) => (
            <ActionItemCard key={index} item={item} index={index} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

/**
 * Action Item Card Component
 */
function ActionItemCard({
  item,
  index,
}: {
  item: Analysis['action_items'][number];
  index: number;
}) {
  const priorityBadge = useMemo(() => {
    const styles = {
      high: 'bg-red-100 text-red-700 border-red-300',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      low: 'bg-green-100 text-green-700 border-green-300',
    };
    return styles[item.priority];
  }, [item.priority]);

  const priorityLabel = useMemo(() => {
    const labels = {
      high: 'Tinggi',
      medium: 'Sedang',
      low: 'Rendah',
    };
    return labels[item.priority];
  }, [item.priority]);

  return (
    <div
      className="p-4 rounded-md bg-secondary/50 border-[2px] border-foreground/30 space-y-2"
      style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 flex-1">
          {item.priority === 'high' ? (
            <AlertCircle
              className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5"
              strokeWidth={2.5}
            />
          ) : (
            <CheckCircle
              className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5"
              strokeWidth={2.5}
            />
          )}
          <span className="text-sm font-['Patrick_Hand'] font-medium">
            {item.issue}
          </span>
        </div>
        <Badge
          className={cn('border-[2px] text-xs font-["Patrick_Hand"]', priorityBadge)}
        >
          {priorityLabel}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground pl-7 font-['Patrick_Hand']">
        {item.how_to_fix}
      </p>
      {item.example_fix && (
        <div
          className="mt-2 p-3 rounded bg-white border-[2px] border-foreground/20"
          style={{ borderRadius: '85px 4px 75px 4px / 4px 75px 4px 85px' }}
        >
          <p className="text-xs text-muted-foreground mb-1 font-['Patrick_Hand']">
            Contoh:
          </p>
          <p className="text-sm italic font-['Patrick_Hand']">
            {item.example_fix}
          </p>
        </div>
      )}
    </div>
  );
}

// Helper untuk class names
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export default AnalyzerPanel;
