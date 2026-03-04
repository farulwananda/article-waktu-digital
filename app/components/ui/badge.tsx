import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center border-[2px] px-3 py-1 text-sm font-['Patrick_Hand'] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-foreground bg-orange-600 text-white shadow-hand-sm",
        secondary:
          "border-foreground bg-orange-100 text-orange-700 shadow-hand-sm",
        destructive:
          "border-foreground bg-destructive text-destructive-foreground shadow-hand-sm",
        outline:
          "border-[2px] border-foreground bg-transparent text-foreground",
        success:
          "border-foreground bg-green-600 text-white shadow-hand-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div 
      className={cn(badgeVariants({ variant }), className)} 
      style={{
        borderRadius: '255px 15px 225px 15px / 15px 225px 15px 255px'
      }}
      {...props} 
    />
  )
}

export { Badge, badgeVariants }
