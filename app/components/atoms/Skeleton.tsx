'use client';

import React from 'react';

/**
 * Loading Skeleton components untuk better UX saat loading
 * Memberikan visual feedback bahwa content sedang dimuat
 */

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Basic skeleton placeholder
 */
export function Skeleton({ className = '', style }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-secondary ${className}`}
      style={{
        borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px',
        ...style,
      }}
    />
  );
}

/**
 * Skeleton untuk Card loading
 */
export function CardSkeleton() {
  return (
    <div className="border-[2px] border-foreground bg-white p-6" style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}>
      <div className="flex items-center gap-2 mb-4">
        <Skeleton className="h-5 w-5" />
        <Skeleton className="h-5 w-32" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
  );
}

/**
 * Skeleton untuk Form loading
 */
export function FormSkeleton() {
  return (
    <div className="border-[2px] border-foreground bg-white p-6" style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}>
      <div className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-12 w-full" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-12 w-32" />
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton untuk Article/Text content
 */
export function ArticleSkeleton() {
  return (
    <div className="border-[2px] border-foreground bg-white p-6" style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5" />
          <Skeleton className="h-5 w-32" />
        </div>
        <Skeleton className="h-6 w-20" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}

/**
 * Skeleton untuk List items
 */
export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-3 border-[2px] border-foreground/30 bg-secondary/50"
          style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}
        >
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  );
}

/**
 * Skeleton untuk Table
 */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="border-[2px] border-foreground bg-white overflow-hidden" style={{ borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px' }}>
      <div className="border-b-[2px] border-foreground p-3">
        <Skeleton className="h-5 w-32" />
      </div>
      <div className="divide-y divide-foreground/20">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-3 flex items-center gap-4">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Full page loading state
 */
export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="h-16 w-16 rounded-lg border-[3px] border-foreground border-t-transparent animate-spin mx-auto" style={{ borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px' }} />
        <p className="text-lg font-['Patrick_Hand'] text-muted-foreground">
          Sedang memuat...
        </p>
      </div>
    </div>
  );
}
