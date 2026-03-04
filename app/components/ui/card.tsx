import * as React from 'react';

import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  decoration?: 'none' | 'tape' | 'tack';
  wobbly?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, decoration = 'none', wobbly = true, ...props }, ref) => {
    const inlineStyle = wobbly ? {
      borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px',
      boxShadow: '3px 3px 0px 0px rgba(45, 45, 45, 0.1)',
    } : undefined;

    return (
      <div
        ref={ref}
        className={cn(
          'bg-card text-card-foreground border-[2px] border-foreground',
          decoration === 'tape' && 'tape',
          decoration === 'tack' && 'tack',
          className
        )}
        style={inlineStyle}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6 border-b-[2px] border-foreground/20', className)}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-['Kalam'] font-bold leading-none tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm text-muted-foreground font-['Patrick_Hand']", className)}
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-4', className)} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex items-center p-6 pt-4 border-t-[2px] border-foreground/20', className)}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
