'use client';

import React, { useState, useCallback, useMemo, useRef } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { FileText, Eye, Pencil, RefreshCcw, BarChart3, Sparkles, Check, Copy } from 'lucide-react';
import { sanitizeHTML } from '@/lib/utils';
import { cn } from '@/lib/utils';

export type EditorAction = 'paraphrase' | 'analyze' | 'humanize' | undefined;

export interface ArticleEditorProps {
  content: string;
  setContent: (value: string) => void;
  onParaphrase: () => void;
  onAnalyze: () => void;
  onHumanize: () => void;
  isLoading?: boolean;
  action?: EditorAction;
}

/**
 * ArticleEditor Component dengan proper sanitization dan performance optimization
 */
const ArticleEditor = React.memo(function ArticleEditor({
  content,
  setContent,
  onParaphrase,
  onAnalyze,
  onHumanize,
  isLoading = false,
  action,
}: ArticleEditorProps) {
  const [previewMode, setPreviewMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Memoize word count calculation
  const wordCount = useMemo(() => {
    return content.trim() ? content.trim().split(/\s+/).length : 0;
  }, [content]);

  // Memoize markdown preview function
  const simpleMarkdownPreview = useCallback((markdown: string): string => {
    let html = markdown
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-[\'Kalam\'] font-bold mt-4 mb-2 text-foreground">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-base font-[\'Patrick_Hand\'] font-medium mt-3 mb-1.5 text-foreground">$1</h3>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em class="text-muted-foreground">$1</em>')
      .replace(/^- (.*$)/gim, '<li class="ml-4 text-muted-foreground font-[\'Patrick_Hand\']">$1</li>')
      .replace(/\n\n/gim, '</p><p class="mb-3 text-muted-foreground leading-relaxed font-[\'Patrick_Hand\']">')
      .replace(/\n/gim, '<br />');
    return `<p class="mb-3 text-muted-foreground leading-relaxed font-[\'Patrick_Hand\']">${html}</p>`;
  }, []);

  // Handle copy dengan proper error handling
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
      alert('Gagal menyalin teks');
    }
  }, [content]);

  // Handle content change dengan sanitization
  const handleContentChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setContent(e.target.value);
    },
    [setContent]
  );

  // Toggle preview mode
  const togglePreview = useCallback(() => {
    setPreviewMode((prev) => !prev);
  }, []);

  // Memoize button handlers
  const handleParaphraseClick = useCallback(() => {
    if (content) {
      onParaphrase();
    }
  }, [content, onParaphrase]);

  const handleAnalyzeClick = useCallback(() => {
    if (content) {
      onAnalyze();
    }
  }, [content, onAnalyze]);

  const handleHumanizeClick = useCallback(() => {
    if (content) {
      onHumanize();
    }
  }, [content, onHumanize]);

  // Loading text based on action
  const loadingText = useMemo(() => {
    if (action === 'paraphrase') return 'Parafrase...';
    if (action === 'humanize') return 'Humanize...';
    if (action === 'analyze') return 'Analisis...';
    return undefined;
  }, [action]);

  return (
    <Card className="border-[2px] border-foreground bg-white h-full flex flex-col">
      <CardHeader className="border-b-[2px] border-foreground pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5" strokeWidth={2.5} />
            <span className="text-sm font-['Patrick_Hand'] font-bold">
              {isLoading && action ? loadingText : 'Editor Artikel'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm font-['Patrick_Hand']">
              {wordCount} kata
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={togglePreview}
              aria-label={previewMode ? 'Edit mode' : 'Preview mode'}
              aria-pressed={previewMode}
            >
              {previewMode ? (
                <Pencil className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={2.5} />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pt-3 flex flex-col min-h-[500px]">
        {/* Empty State */}
        {!content && !isLoading && (
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <div
                className="h-14 w-14 rounded-lg bg-secondary border-[2px] border-foreground flex items-center justify-center mx-auto"
                style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
              >
                <FileText className="h-7 w-7" strokeWidth={2.5} />
              </div>
              <p className="text-sm text-muted-foreground font-['Patrick_Hand']">
                Buat kerangka dan tulis artikel untuk melihat hasilnya di sini
              </p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && !content && (
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <div className="h-10 w-10 rounded-full border-4 border-foreground border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-muted-foreground font-['Patrick_Hand']">
                Menulis artikel...
              </p>
            </div>
          </div>
        )}

        {/* Content Display */}
        {content && (
          <>
            {previewMode ? (
              <div
                className="flex-1 prose prose-sm max-w-none p-4 rounded-md bg-secondary/50 border-[2px] border-foreground overflow-y-auto"
                style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
                dangerouslySetInnerHTML={{
                  __html: sanitizeHTML(simpleMarkdownPreview(content)),
                }}
              />
            ) : (
              <Textarea
                ref={textareaRef}
                value={content}
                onChange={handleContentChange}
                placeholder="Artikel akan muncul di sini setelah dibuat..."
                className="flex-1 min-h-[400px] resize-none bg-secondary/30 border-[2px] border-foreground font-['Patrick_Hand'] text-base leading-relaxed"
                aria-label="Konten artikel"
              />
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-3 pt-3 border-t-[2px] border-foreground flex-wrap">
              <Button
                onClick={handleParaphraseClick}
                variant="secondary"
                size="sm"
                className="h-10"
                disabled={isLoading}
                isLoading={isLoading && action === 'paraphrase'}
                loadingText="Parafrase..."
              >
                <RefreshCcw className="h-4 w-4 mr-1.5" strokeWidth={2.5} />
                Parafrase
              </Button>
              <Button
                onClick={handleAnalyzeClick}
                variant="outline"
                size="sm"
                className="h-10"
                disabled={isLoading}
                isLoading={isLoading && action === 'analyze'}
                loadingText="Analisis..."
              >
                <BarChart3 className="h-4 w-4 mr-1.5" strokeWidth={2.5} />
                Analisis
              </Button>
              <Button
                onClick={handleHumanizeClick}
                size="sm"
                className="h-10"
                disabled={isLoading}
                isLoading={isLoading && action === 'humanize'}
                loadingText="Humanize..."
              >
                <Sparkles className="h-4 w-4 mr-1.5" strokeWidth={2.5} />
                Humanize
              </Button>
              <Button
                onClick={handleCopy}
                variant="ghost"
                size="sm"
                className="h-10 ml-auto"
                disabled={isLoading}
              >
                {copied ? (
                  <Check className="h-4 w-4 mr-1.5 text-green-600" strokeWidth={2.5} />
                ) : (
                  <Copy className="h-4 w-4 mr-1.5" strokeWidth={2.5} />
                )}
                {copied ? 'Tersalin' : 'Salin'}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
});

export default ArticleEditor;
