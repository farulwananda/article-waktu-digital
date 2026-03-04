import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-orange-600 text-white border-[3px] border-foreground shadow-hand hover:bg-orange-700 hover:shadow-hand-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]',
        destructive:
          'bg-destructive text-destructive-foreground border-[3px] border-foreground shadow-hand hover:bg-red-700 hover:text-white hover:shadow-hand-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]',
        outline:
          'bg-white text-foreground border-[3px] border-foreground shadow-hand hover:bg-orange-600 hover:text-white hover:shadow-hand-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]',
        secondary:
          'bg-orange-100 text-orange-700 border-[3px] border-foreground shadow-hand hover:bg-orange-600 hover:text-white hover:shadow-hand-sm hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]',
        ghost: 'hover:bg-orange-100 hover:text-orange-700',
        link: 'text-orange-600 underline-offset-4 hover:underline decoration-[3px]',
      },
      size: {
        default: 'h-12 px-6 text-lg',
        sm: 'h-10 rounded-md px-4 text-base',
        lg: 'h-14 px-8 text-xl',
        icon: 'h-12 w-12',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  wobbly?: boolean;
  isLoading?: boolean;
  loadingText?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      wobbly = true,
      isLoading = false,
      loadingText,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    const inlineStyle = wobbly && variant !== 'ghost' && variant !== 'link' ? {
      borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px',
    } : undefined;

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "font-['Patrick_Hand']"
        )}
        ref={ref}
        disabled={disabled || isLoading}
        style={inlineStyle}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5 mr-2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {loadingText || children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
