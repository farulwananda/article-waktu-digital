import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full border-[2px] border-foreground bg-white px-4 py-3 text-base shadow-sm font-['Patrick_Hand']",
        "placeholder:text-muted-foreground/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d5da1] focus-visible:ring-opacity-20 focus-visible:border-[#2d5da1]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "hover:border-foreground/80",
        className
      )}
      style={{
        borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px'
      }}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
