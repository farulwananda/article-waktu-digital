'use client';

import React, { useMemo } from 'react';
import { SeoOutline } from '@/lib/schema';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { Skeleton, ListSkeleton } from '../atoms/Skeleton';

export interface SeoPanelProps {
  seoOutline: SeoOutline | null;
  onUseOutline: () => void;
  isLoading?: boolean;
}

/**
 * SeoPanel Component untuk menampilkan SEO outline
 * Optimized dengan React.memo dan useMemo
 */
const SeoPanel = React.memo(function SeoPanel({
  seoOutline,
  onUseOutline,
  isLoading = false,
}: SeoPanelProps) {
  // Memoize loading state
  const loadingContent = useMemo(
    () => (
      <Card className="border-[2px] border-foreground bg-white">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
            <span className="text-sm font-['Patrick_Hand'] font-bold">
              Membuat SEO + Kerangka...
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <ListSkeleton count={3} />
        </CardContent>
      </Card>
    ),
    []
  );

  if (isLoading) {
    return loadingContent;
  }

  if (!seoOutline) {
    return null;
  }

  const titleLength = seoOutline.seo_title.length;
  const descriptionLength = seoOutline.meta_description.length;

  return (
    <Card className="border-[2px] border-foreground bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-green-600" strokeWidth={2.5} />
          <span className="text-sm font-['Patrick_Hand'] font-bold">
            SEO & Kerangka Siap!
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* SEO Meta */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-['Kalam']">
            <FileText className="h-4 w-4" strokeWidth={2.5} />
            Meta SEO
          </div>

          <div className="space-y-2">
            {/* SEO Title */}
            <div
              className="p-3 rounded-md bg-secondary border-[2px] border-foreground"
              style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
            >
              <p className="text-xs text-muted-foreground mb-1 font-['Patrick_Hand']">
                Judul
              </p>
              <p className="text-sm font-['Patrick_Hand'] font-medium truncate">
                {seoOutline.seo_title}
              </p>
              <p
                className={cn(
                  'text-xs text-muted-foreground mt-1 font-["Patrick_Hand"]',
                  titleLength > 60 ? 'text-red-600' : ''
                )}
              >
                {titleLength}/60 karakter
              </p>
            </div>

            {/* Meta Description */}
            <div
              className="p-3 rounded-md bg-secondary border-[2px] border-foreground"
              style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
            >
              <p className="text-xs text-muted-foreground mb-1 font-['Patrick_Hand']">
                Deskripsi
              </p>
              <p className="text-xs text-muted-foreground line-clamp-2 font-['Patrick_Hand']">
                {seoOutline.meta_description}
              </p>
              <p
                className={cn(
                  'text-xs text-muted-foreground mt-1 font-["Patrick_Hand"]',
                  descriptionLength < 150 || descriptionLength > 160
                    ? 'text-red-600'
                    : ''
                )}
              >
                {descriptionLength}/160 karakter
              </p>
            </div>

            {/* Meta Keywords */}
            <div className="flex flex-wrap gap-2">
              {seoOutline.meta_keywords.slice(0, 6).map((keyword, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-sm font-['Patrick_Hand']"
                >
                  {keyword}
                </Badge>
              ))}
              {seoOutline.meta_keywords.length > 6 && (
                <Badge variant="outline" className="text-sm font-['Patrick_Hand']">
                  +{seoOutline.meta_keywords.length - 6}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Outline */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-['Kalam']">
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
            Kerangka ({seoOutline.outline.length} bagian)
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {seoOutline.outline.map((section, index) => (
              <div
                key={index}
                className="p-3 rounded-md bg-secondary/50 border-[2px] border-foreground/30 hover:border-foreground/60 transition-all"
                style={{
                  borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px',
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 h-6 w-6 rounded-full bg-secondary text-sm font-['Kalam'] font-bold flex items-center justify-center border-[2px] border-foreground">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-['Patrick_Hand'] font-medium truncate">
                      {section.h2}
                    </h4>
                    {section.h3 && section.h3.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-1 font-['Patrick_Hand']">
                        {section.h3.length} sub-bagian
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Generate Article Button */}
        <Button
          onClick={onUseOutline}
          className="w-full h-12 text-lg"
          aria-label="Tulis artikel berdasarkan kerangka"
        >
          <Sparkles className="h-5 w-5 mr-2" strokeWidth={2.5} />
          Tulis Artikel
        </Button>
      </CardContent>
    </Card>
  );
});

// Helper untuk class names
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export default SeoPanel;
